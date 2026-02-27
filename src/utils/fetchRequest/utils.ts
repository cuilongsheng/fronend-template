import type { RequestOptions } from './types'

/**
 * 获取默认 baseURL：
 * - 开发环境：走 Vite 代理（同源 /api），避免 CORS
 * - 生产环境：优先使用 VITE_API_BASE_URL
 */
export const getDefaultBaseURL = (): string => {
  if (typeof import.meta === 'undefined' || !import.meta.env) return '/api'
  return import.meta.env.DEV ? '/api' : (import.meta.env.VITE_API_BASE_URL ?? '/api')
}

/**
 * 拼接 baseURL 和 url，处理斜杠
 */
export const buildFullUrl = (baseURL: string | undefined, url: string): string => {
  if (!baseURL) return url
  const base = baseURL.endsWith('/') ? baseURL.slice(0, -1) : baseURL
  const path = url.startsWith('/') ? url : `/${url}`
  return `${base}${path}`
}

/**
 * 根据 Content-Type 解析响应体
 */
export const parseResponse = async <T>(res: Response): Promise<T> => {
  const contentType = res.headers.get('content-type') ?? ''
  if (contentType.includes('application/json')) {
    return (await res.json()) as T
  }
  if (contentType.includes('text/')) {
    return (await res.text()) as unknown as T
  }
  return (await res.arrayBuffer()) as unknown as T
}

/**
 * 统一执行一次 fetch：包含 afterResponse、ok 校验、body 解析
 */
export const fetchAndParse = async <T>(fullUrl: string, config: RequestOptions, runAfter: (r: Response) => Promise<Response>) => {
  let response = await fetch(fullUrl, config)
  response = await runAfter(response)
  if (!response.ok) throw response
  return parseResponse<T>(response)
}

