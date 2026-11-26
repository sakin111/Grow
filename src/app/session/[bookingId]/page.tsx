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
import { Hand, Loader2, MessageSquare, PhoneOff } from 'lucide-react'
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
  const [isChatOpen, setIsChatOpen] = useState(false)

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
      <div className="flex min-h-dvh flex-col items-center justify-center gap-4">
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
      <div className="flex min-h-dvh flex-col items-center justify-center gap-4">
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
    <div className="flex h-dvh w-full overflow-hidden bg-zinc-950">
      <div className="relative flex min-h-0 min-w-0 flex-1 flex-col bg-zinc-950">
        <div className="absolute left-3 right-3 top-3 z-10 flex items-center justify-between gap-2 sm:left-4 sm:right-4 sm:top-4">
          <div className="flex min-w-0 items-center gap-3 rounded-full bg-background/80 px-3 py-2 text-foreground shadow-md backdrop-blur-sm sm:gap-4 sm:px-4">
            <span className="font-bold">🌱 Grow Room</span>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 animate-pulse rounded-full bg-red-500"></span>
              <span className="text-sm font-semibold">LIVE</span>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <Button
              variant="secondary"
              size="icon"
              className="h-10 w-10 lg:hidden"
              onClick={() => setIsChatOpen(true)}
              aria-label="Open chat"
              title="Open chat"
            >
              <MessageSquare className="h-4 w-4" />
            </Button>
            <Button
              variant={isHandRaised ? 'default' : 'secondary'}
              size="sm"
              onClick={handleToggleHand}
              className="h-10 min-w-10 rounded-full px-3 shadow-lg"
              aria-label={isHandRaised ? 'Lower hand' : 'Raise hand'}
            >
              <Hand className="h-4 w-4 sm:mr-2" />
              <span className="hidden sm:inline">{isHandRaised ? 'Lower Hand' : 'Raise Hand'}</span>
            </Button>
            {user?.role === 'MENTOR' && (
              <Button
                variant="destructive"
                size="sm"
                onClick={handleEndSession}
                disabled={isEndingSession}
                className="h-10 min-w-10 rounded-full px-3 shadow-lg"
                aria-label={isEndingSession ? 'Ending session' : 'End session for all'}
              >
                {isEndingSession ? (
                  <Loader2 className="h-4 w-4 animate-spin sm:mr-2" />
                ) : (
                  <PhoneOff className="h-4 w-4 sm:mr-2" />
                )}
                <span className="hidden sm:inline">
                  {isEndingSession ? 'Ending Session...' : 'End Session For All'}
                </span>
              </Button>
            )}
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
          style={{
            height: '100%',
            width: '100%',
            minHeight: 0,
            minWidth: 0,
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <VideoConference />
          <RoomAudioRenderer />
        </LiveKitRoom>
        {isChatOpen && (
          <div className="absolute inset-0 z-20 bg-background lg:hidden">
            <ChatPanel
              connected={connected}
              onSendMessage={sendMessage}
              onClose={() => setIsChatOpen(false)}
            />
          </div>
        )}
      </div>
      <aside className="hidden h-full w-80 shrink-0 border-l bg-card lg:block">
        <ChatPanel connected={connected} onSendMessage={sendMessage} />
      </aside>
    </div>
  )
}
