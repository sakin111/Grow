import { afterEach, describe, expect, it, vi } from 'vitest'
import { getBackendApiUrl, getBackendSocketUrl } from '@/lib/backend-urls'

afterEach(() => {
  vi.unstubAllEnvs()
})

describe('backend URL configuration', () => {
  it('normalizes the deployed API base and socket origin', () => {
    vi.stubEnv('NEXT_PUBLIC_API_URL', 'https://api.example.test/api/v1/')
    vi.stubEnv('NEXT_PUBLIC_SOCKET_URL', 'https://api.example.test/')

    expect(getBackendApiUrl()).toBe('https://api.example.test/api/v1')
    expect(getBackendSocketUrl()).toBe('https://api.example.test')
  })

  it('rejects missing or undefined URLs instead of creating invalid endpoints', () => {
    vi.stubEnv('NEXT_PUBLIC_API_URL', '')
    vi.stubEnv('NEXT_PUBLIC_SOCKET_URL', 'undefined')

    expect(() => getBackendApiUrl()).toThrow('NEXT_PUBLIC_API_URL')
    expect(() => getBackendSocketUrl()).toThrow('NEXT_PUBLIC_SOCKET_URL')
  })

  it('rejects localhost URLs in production', () => {
    vi.stubEnv('NODE_ENV', 'production')
    vi.stubEnv('NEXT_PUBLIC_API_URL', 'http://localhost:5000/api/v1')

    expect(() => getBackendApiUrl()).toThrow('localhost in production')
  })
})
