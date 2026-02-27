import { buildFullUrl, getDefaultBaseURL } from './utils'

// token refresh 并发锁
let isRefreshing = false
let queue: ((token: string) => void)[] = []

export const subscribeTokenRefresh = (cb: (token: string) => void) => {
  queue.push(cb)
}

export const notifyTokenRefresh = (token: string) => {
  queue.forEach(cb => cb(token))
  queue = []
}

export const refreshToken = async (): Promise<string> => {
  const baseURL = getDefaultBaseURL()
  const refreshUrl = buildFullUrl(baseURL, '/auth/refresh')

  const res = await fetch(refreshUrl, {
    method: 'POST',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
    },
  })

  if (!res.ok) throw new Error('refresh failed')

  const data = await res.json()
  // 兼容不同的字段名：accessToken / access_token
  return data.accessToken ?? data.access_token ?? data.token
}

export const handleTokenRefresh = async (): Promise<string> => {
  if (isRefreshing) {
    return new Promise(resolve => {
      subscribeTokenRefresh(resolve)
    })
  }

  isRefreshing = true

  try {
    const newToken = await refreshToken()
    notifyTokenRefresh(newToken)
    return newToken
  } finally {
    isRefreshing = false
  }
}
