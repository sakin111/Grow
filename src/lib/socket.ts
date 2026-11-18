import { io, Socket } from 'socket.io-client'
import { getBackendSocketUrl } from '@/lib/backend-urls'

let socket: Socket | null = null

export function getSocket(): Socket {
  if (!socket) {
    socket = io(`${getBackendSocketUrl()}/video`, {
      autoConnect: false,
      withCredentials: true,
      transports: ['websocket', 'polling'],
    })
  }
  return socket
}

export function connectSocket(accessToken: string) {
  const s = getSocket()
  s.auth = { token: accessToken }
  s.connect()
  return s
}

export function disconnectSocket() {
  socket?.disconnect()
  socket = null
}
