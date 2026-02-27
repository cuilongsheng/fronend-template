// request/index.ts
import { createHttpError } from './error'
import { runAfterResponse, runBeforeRequest, runErrorInterceptors } from './interceptors'
import { handleTokenRefresh } from './refreshToken'
import type { RequestOptions } from './types'
import { buildFullUrl, fetchAndParse, getDefaultBaseURL } from './utils'

export const request = async <T = any>(url: string, options: RequestOptions = {}): Promise<T> => {
  const controller = new AbortController()
  const timeoutId = options.timeout ? setTimeout(() => controller.abort(), options.timeout) : null

  // 设置默认 baseURL
  const baseURL = options.baseURL ?? getDefaultBaseURL()

  try {
    const finalConfig = await runBeforeRequest({
      credentials: 'include',
      ...options,
      baseURL,
      signal: controller.signal,
    })

    const fullUrl = buildFullUrl(finalConfig.baseURL, url)
    return await fetchAndParse<T>(fullUrl, finalConfig, runAfterResponse)
  } catch (err: any) {
    // 401 自动 refresh
    if (err instanceof Response && err.status === 401) {
      const token = await handleTokenRefresh()

      const retryConfig = await runBeforeRequest({
        ...options,
        baseURL,
        headers: {
          ...options.headers,
          Authorization: `Bearer ${token}`,
        },
      })

      const retryFullUrl = buildFullUrl(retryConfig.baseURL, url)
      return await fetchAndParse<T>(retryFullUrl, retryConfig, runAfterResponse)
    }
    const httpError = await createHttpError(err)
    // 统一对 HttpError 做错误拦截（埋点/提示/登出等）
    await runErrorInterceptors(httpError)
  } finally {
    timeoutId && clearTimeout(timeoutId)
  }
}
