function parsePublicUrl(value: string | undefined, variableName: string): URL {
  const configuredValue = value?.trim()
  if (!configuredValue || /undefined|null/i.test(configuredValue)) {
    throw new Error(`${variableName} must be configured with the deployed backend URL`)
  }

  let url: URL
  try {
    url = new URL(configuredValue)
  } catch {
    throw new Error(`${variableName} must be a valid absolute URL`)
  }

  if (url.protocol !== 'https:' && url.protocol !== 'http:') {
    throw new Error(`${variableName} must use HTTP or HTTPS`)
  }

  const hostname = url.hostname.toLowerCase()
  const isLocalHost =
    hostname === 'localhost' ||
    hostname === '127.0.0.1' ||
    hostname === '::1' ||
    hostname === '[::1]' ||
    hostname === '0.0.0.0' ||
    hostname.endsWith('.localhost')

  if (process.env.NODE_ENV === 'production' && isLocalHost) {
    throw new Error(`${variableName} cannot use localhost in production`)
  }
  if (process.env.NODE_ENV === 'production' && url.protocol !== 'https:') {
    throw new Error(`${variableName} must use HTTPS in production`)
  }

  return url
}

export function getBackendApiUrl(): string {
  const url = parsePublicUrl(process.env.NEXT_PUBLIC_API_URL, 'NEXT_PUBLIC_API_URL')
  const pathname = url.pathname.replace(/\/+$/, '')

  if (!pathname.endsWith('/api/v1') || url.search || url.hash) {
    throw new Error('NEXT_PUBLIC_API_URL must end with /api/v1')
  }

  return `${url.origin}${pathname}`
}

export function getBackendSocketUrl(): string {
  const url = parsePublicUrl(process.env.NEXT_PUBLIC_SOCKET_URL, 'NEXT_PUBLIC_SOCKET_URL')

  if (url.pathname !== '/' || url.search || url.hash) {
    throw new Error('NEXT_PUBLIC_SOCKET_URL must be the backend origin without a path')
  }

  return url.origin
}
