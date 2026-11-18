import { isAxiosError } from 'axios'

export type SessionAccessAction = 'start' | 'join'

export function getSessionAccessErrorMessage(
  error: unknown,
  action: SessionAccessAction
): string {
  if (!isAxiosError<{ message?: unknown }>(error)) {
    return error instanceof Error ? error.message : 'Could not access the video session'
  }

  const status = error.response?.status
  const message = error.response?.data?.message
  if (status === 401) return 'Your session authentication expired or is invalid. Sign in again.'
  if (status === 403) return 'You are not allowed to access this video session.'
  if (typeof message === 'string' && message.trim()) return message
  if (!error.response) return 'Network connection failed. Check your connection and try again.'
  if (action === 'start' && (status === 400 || status === 409)) {
    return 'This booking must be confirmed before the mentor can start the session.'
  }
  if (action === 'join' && (status === 400 || status === 404 || status === 409)) {
    return 'The mentor has not started this session yet.'
  }
  return action === 'start' ? 'Failed to start the video session.' : 'Failed to join the video session.'
}
