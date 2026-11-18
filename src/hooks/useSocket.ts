import { useEffect, useState } from 'react'
import { connectSocket, disconnectSocket, getSocket } from '@/lib/socket'
import { useVideoStore } from '@/stores/videoStore'
import { apiService } from '@/lib/apiService'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'
import type { ChatMessage, ParticipantInfo } from '@/types'

type EventPayload = Record<string, unknown>

function asPayload(value: unknown): EventPayload | null {
  return typeof value === 'object' && value !== null
    ? value as EventPayload
    : null
}

function normalizeMessage(value: unknown): ChatMessage | null {
  const payload = asPayload(value)
  if (!payload) return null

  const message = payload.message ?? payload.content
  if (typeof message !== 'string') return null

  const timestamp = payload.timestamp ?? payload.createdAt
  return {
    id: String(payload.id ?? `${Date.now()}-${message.slice(0, 12)}`),
    senderId: String(payload.senderId ?? payload.userId ?? ''),
    senderName: String(payload.senderName ?? payload.userName ?? payload.name ?? 'Participant'),
    message,
    timestamp: typeof timestamp === 'string' ? timestamp : new Date().toISOString(),
  }
}

function normalizeParticipant(value: unknown): ParticipantInfo | null {
  const payload = asPayload(value)
  if (!payload) return null
  const participant = asPayload(payload.participant) ?? asPayload(payload.user) ?? payload
  const userId = participant.userId ?? participant.id ?? participant.participantId
  if (typeof userId !== 'string') return null

  return {
    userId,
    userName: String(participant.userName ?? participant.name ?? 'Participant'),
    role: String(participant.role ?? 'OWNER'),
    handRaised: participant.handRaised === true,
    joinedAt: typeof participant.joinedAt === 'number' ? participant.joinedAt : Date.now(),
  }
}

function getParticipantId(value: unknown): string | null {
  if (typeof value === 'string') return value
  const payload = asPayload(value)
  const participant = payload && (asPayload(payload.participant) ?? asPayload(payload.user) ?? payload)
  const userId = participant?.userId ?? participant?.id ?? participant?.participantId
  return typeof userId === 'string' ? userId : null
}

function isAuthenticationError(error: Error): boolean {
  const detail = error as Error & { data?: { code?: string; message?: string } }
  return /auth|token|unauthor/i.test(
    `${error.message} ${detail.data?.code ?? ''} ${detail.data?.message ?? ''}`
  )
}

export function useSocket(bookingId: string, enabled = true) {
  const [connected, setConnected] = useState(false)
  const router = useRouter()
  const addParticipant = useVideoStore(state => state.addParticipant)
  const removeParticipant = useVideoStore(state => state.removeParticipant)
  const addMessage = useVideoStore(state => state.addMessage)
  const toggleHandRaise = useVideoStore(state => state.toggleHandRaise)

  useEffect(() => {
    if (!enabled) return

    let disposed = false
    let socket: ReturnType<typeof connectSocket> | null = null
    let authRefreshAttempted = false
    let authRefreshInProgress = false
    let connectionErrorShown = false
    let leaveEmitted = false

    const leaveRoom = () => {
      if (leaveEmitted) return
      leaveEmitted = true
      socket?.emit('leave_video_session', bookingId)
    }
    const handlePageShow = (event: PageTransitionEvent) => {
      if (!event.persisted || !leaveEmitted || !socket?.connected) return
      leaveEmitted = false
      socket.emit('join-room', { bookingId })
    }

    const initializeSocket = async () => {
      try {
        const response = await apiService.auth.refreshToken()
        const accessToken = response.data.data?.accessToken
        if (typeof accessToken !== 'string' || !accessToken) {
          throw new Error('Socket access token was not returned')
        }
        if (disposed) return

        socket = getSocket()
        socket.on('connect', () => {
          connectionErrorShown = false
          authRefreshAttempted = false
          leaveEmitted = false
          setConnected(true)
          socket?.emit('join-room', { bookingId })
        })
        socket.on('disconnect', () => setConnected(false))

        const handleParticipantJoined = (payload: unknown) => {
          const participant = normalizeParticipant(payload)
          if (participant) addParticipant(participant)
        }
        const handleParticipantLeft = (payload: unknown) => {
          const userId = getParticipantId(payload)
          if (userId) removeParticipant(userId)
        }
        const handleMessage = (payload: unknown) => {
          const message = normalizeMessage(payload)
          if (message) addMessage(message)
        }

        socket.on('participant-joined', handleParticipantJoined)
        socket.on('peer_joined', handleParticipantJoined)
        socket.on('participant-left', handleParticipantLeft)
        socket.on('peer_left', handleParticipantLeft)
        socket.on('chat-message', handleMessage)
        socket.on('new_message', handleMessage)
        socket.on('hand-raised', (payload: unknown) => {
          const data = asPayload(payload)
          const userId = getParticipantId(payload)
          if (data && userId) toggleHandRaise(userId, data.raised === true)
        })
        socket.on('session-ended', () => {
          toast.info('Session has ended')
          router.push(`/sessions/${bookingId}`)
        })
        socket.on('connect_error', (error: Error) => {
          setConnected(false)

          if (isAuthenticationError(error) && !authRefreshAttempted && !authRefreshInProgress) {
            authRefreshAttempted = true
            authRefreshInProgress = true
            void apiService.auth.refreshToken()
              .then(refreshResponse => {
                const refreshedToken = refreshResponse.data.data?.accessToken
                if (typeof refreshedToken !== 'string' || !refreshedToken) {
                  throw new Error('Socket access token was not returned')
                }
                if (!disposed && socket) {
                  socket.disconnect()
                  socket.auth = { token: refreshedToken }
                  socket.connect()
                }
              })
              .catch(() => {
                if (!disposed) toast.error('Session chat authentication expired. Sign in again.')
              })
              .finally(() => {
                authRefreshInProgress = false
              })
            return
          }

          if (!connectionErrorShown && !disposed) {
            connectionErrorShown = true
            toast.error(isAuthenticationError(error)
              ? 'Session chat authentication failed.'
              : 'Session chat lost its network connection. Reconnecting…')
          }
        })

        connectSocket(accessToken)
      } catch (error: unknown) {
        if (!disposed) {
          const message = error instanceof Error ? error.message : 'Socket initialization failed'
          toast.error(`Session chat unavailable: ${message}`)
        }
      }
    }

    window.addEventListener('pagehide', leaveRoom)
    window.addEventListener('pageshow', handlePageShow)
    void initializeSocket()

    return () => {
      disposed = true
      setConnected(false)
      leaveRoom()
      window.removeEventListener('pagehide', leaveRoom)
      window.removeEventListener('pageshow', handlePageShow)
      disconnectSocket()
    }
  }, [addMessage, addParticipant, bookingId, enabled, removeParticipant, router, toggleHandRaise])

  const sendMessage = (message: string) => {
    const socket = getSocket()
    if (!socket.connected) {
      toast.error('Session chat is not connected yet')
      return
    }
    socket.emit('chat-message', { bookingId, message })
  }

  const raiseHand = (raised: boolean) => {
    const socket = getSocket()
    if (socket.connected) socket.emit('raise-hand', { bookingId, raised })
  }

  const endSession = () => {
    const socket = getSocket()
    if (socket.connected) socket.emit('session-ended', { bookingId })
  }

  return { connected, sendMessage, raiseHand, endSession }
}
