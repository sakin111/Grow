'use client'

import { LiveKitRoom, VideoConference, RoomAudioRenderer } from '@livekit/components-react'
import '@livekit/components-styles'
import { Room } from 'livekit-client'
import { isAxiosError } from 'axios'
import { useVideoStore } from '@/stores/videoStore'
import { useParams, useRouter } from 'next/navigation'
import { ChatPanel } from '@/components/video/ChatPanel'
import { useAuthStore } from '@/stores/authStore'
import { Button } from '@/components/ui/button'
import { Hand, Loader2 } from 'lucide-react'
import { useSocket } from '@/hooks/useSocket'
import { useEffect, useState } from 'react'
import { apiService } from '@/lib/apiService'
import { toast } from 'sonner'
import { getSessionAccessErrorMessage } from '@/lib/session-errors'

export default function SessionPage() {
  const { bookingId } = useParams<{ bookingId: string }>()
  const { token, serverUrl } = useVideoStore()
  const setLiveKitConfig = useVideoStore(state => state.setLiveKitConfig)
  const router = useRouter()
  const user = useAuthStore(state => state.user)
  const { connected, raiseHand, endSession, sendMessage } = useSocket(
    bookingId,
    Boolean(token && serverUrl)
  )
  const [room, setRoom] = useState<Room | null>(null)
  const [isHandRaised, setIsHandRaised] = useState(false)
  const [isEndingSession, setIsEndingSession] = useState(false)
  const [isRestoring, setIsRestoring] = useState(false)
  const [restoreError, setRestoreError] = useState<string | null>(null)
  const [roomError, setRoomError] = useState<string | null>(null)
  const [isConnecting, setIsConnecting] = useState(true)
  const [restoreAttempt, setRestoreAttempt] = useState(0)
  const [connectAttempt, setConnectAttempt] = useState(0)

  useEffect(() => {
    if (token && serverUrl) return
    if (user?.role !== 'MENTOR' && user?.role !== 'OWNER') return

    let cancelled = false
    const action = user.role === 'MENTOR' ? 'start' : 'join'

    const restoreSession = async () => {
      try {
        const response = action === 'start'
          ? await apiService.session.startSession(bookingId)
          : await apiService.session.joinSession(bookingId)
        const credentials = response.data?.data
        if (
          typeof credentials?.token !== 'string' ||
          !credentials.token ||
          typeof credentials.serverUrl !== 'string' ||
          !credentials.serverUrl
        ) {
          throw new Error('The backend did not return valid video session credentials.')
        }
        if (!cancelled) {
          setLiveKitConfig({
            token: credentials.token,
            serverUrl: credentials.serverUrl,
            roomName: bookingId,
          })
        }
      } catch (error: unknown) {
        if (!cancelled) {
          const message = getSessionAccessErrorMessage(error, action)
          setRestoreError(message)
          toast.error(message)
        }
      } finally {
        if (!cancelled) setIsRestoring(false)
      }
    }

    void restoreSession()
    return () => {
      cancelled = true
    }
  }, [bookingId, restoreAttempt, serverUrl, setLiveKitConfig, token, user?.role])

  useEffect(() => {
    if (!token || !serverUrl) return

    let disposed = false
    let disconnected = false
    const liveKitRoom = new Room()

    const disconnectRoom = () => {
      if (disconnected) return
      disconnected = true
      for (const publication of liveKitRoom.localParticipant.trackPublications.values()) {
        const track = publication.track
        if (track) {
          track.detach()
          track.stop()
        }
      }
      void liveKitRoom.disconnect()
    }

    void liveKitRoom.connect(serverUrl, token)
      .then(() => {
        if (!disposed) {
          setRoom(liveKitRoom)
          setIsConnecting(false)
        }
      })
      .catch((error: unknown) => {
        if (disposed) return
        const detail = error instanceof Error ? error.message : ''
        const message = /token|auth|401/i.test(detail)
          ? 'The video session token is expired or invalid. Return to the session and join again.'
          : !navigator.onLine || /network|timeout|connect|signal/i.test(detail)
            ? 'Video connection failed. Check your network connection and try again.'
            : 'Could not connect to the video session. Please try again.'
        setRoomError(message)
        setIsConnecting(false)
        toast.error(message)
      })

    window.addEventListener('pagehide', disconnectRoom)
    const handlePageShow = (event: PageTransitionEvent) => {
      if (!event.persisted) return
      setRoom(null)
      setRoomError(null)
      setIsConnecting(true)
      setConnectAttempt(attempt => attempt + 1)
    }
    window.addEventListener('pageshow', handlePageShow)
    return () => {
      disposed = true
      window.removeEventListener('pagehide', disconnectRoom)
      window.removeEventListener('pageshow', handlePageShow)
      disconnectRoom()
    }
  }, [connectAttempt, serverUrl, token])

  useEffect(() => () => {
    useVideoStore.getState().reset()
  }, [])

  const handleEndSession = async () => {
    setIsEndingSession(true)
    try {
      await apiService.session.endSession(bookingId)
      endSession()
      router.push(`/sessions/${bookingId}`)
    } catch (error: unknown) {
      const message = isAxiosError<{ message?: string }>(error)
        ? error.response?.data?.message || 'Failed to end session'
        : error instanceof Error ? error.message : 'Failed to end session'
      toast.error(message)
      setIsEndingSession(false)
    }
  }

  if (!token || !serverUrl) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-4">
        {restoreError ? (
          <>
            <p role="alert" className="text-center text-destructive">{restoreError}</p>
            <Button
              onClick={() => {
                setRestoreError(null)
                setIsRestoring(true)
                setRestoreAttempt(attempt => attempt + 1)
              }}
              disabled={isRestoring}
            >
              {isRestoring ? 'Rejoining...' : 'Try Again'}
            </Button>
          </>
        ) : (
          <>
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <p>
              {isRestoring
                ? 'Restoring session...'
                : user?.role === 'MENTOR' || user?.role === 'OWNER'
                  ? 'Restoring session...'
                  : 'Loading your account...'}
            </p>
          </>
        )}
        <Button variant="outline" onClick={() => router.push(`/sessions/${bookingId}`)}>
          Go Back
        </Button>
      </div>
    )
  }

  const handleToggleHand = () => {
    const newState = !isHandRaised
    setIsHandRaised(newState)
    raiseHand(newState)
  }

  if (roomError || !room) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-4">
        {roomError ? (
          <p role="alert" className="text-center text-destructive">{roomError}</p>
        ) : (
          <>
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <p>{isConnecting ? 'Connecting to video...' : 'Preparing video room...'}</p>
          </>
        )}
        {roomError && (
          <Button
            onClick={() => {
              setRoomError(null)
              setRoom(null)
              setIsConnecting(true)
              setConnectAttempt(attempt => attempt + 1)
            }}
          >
            Reconnect
          </Button>
        )}
        <Button variant="outline" onClick={() => router.push(`/sessions/${bookingId}`)}>
          Go Back
        </Button>
      </div>
    )
  }

  return (
    <div className="flex h-full w-full">
      <div className="relative flex flex-1 flex-col bg-zinc-950">
        <div className="absolute left-4 top-4 z-10 flex items-center gap-4 rounded-full bg-background/80 px-4 py-2 text-foreground shadow-md backdrop-blur-sm">
          <span className="font-bold">🌱 Grow Room</span>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 animate-pulse rounded-full bg-red-500"></span>
            <span className="text-sm font-semibold">LIVE</span>
          </div>
        </div>

        <LiveKitRoom
          room={room}
          token={token}
          serverUrl={serverUrl}
          connect={false}
          onConnected={() => {
            setIsConnecting(false)
            setRoomError(null)
          }}
          onDisconnected={() => setIsConnecting(false)}
          onError={() => {
            const message = 'The video connection failed. Check your network and try reconnecting.'
            setRoomError(message)
            toast.error(message)
          }}
          onMediaDeviceFailure={(_failure, kind) => {
            const device = kind === 'audioinput' ? 'microphone' : 'camera'
            toast.error(`Could not access your ${device}. Allow browser permission and try again.`)
          }}
          style={{ height: '100%', display: 'flex', flexDirection: 'column' }}
        >
          <VideoConference />
          <RoomAudioRenderer />
        </LiveKitRoom>

        <div className="absolute bottom-4 left-4 z-10 flex gap-2">
          <Button
            variant={isHandRaised ? 'default' : 'secondary'}
            size="sm"
            onClick={handleToggleHand}
            className="rounded-full shadow-lg"
          >
            <Hand className="mr-2 h-4 w-4" />
            {isHandRaised ? 'Lower Hand' : 'Raise Hand'}
          </Button>

          {user?.role === 'MENTOR' && (
            <Button
              variant="destructive"
              size="sm"
              onClick={handleEndSession}
              disabled={isEndingSession}
              className="rounded-full shadow-lg"
            >
              {isEndingSession ? 'Ending Session...' : 'End Session For All'}
            </Button>
          )}
        </div>
      </div>

      <ChatPanel connected={connected} onSendMessage={sendMessage} />
    </div>
  )
}
