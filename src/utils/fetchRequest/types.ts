export interface RequestError<T = any> {
  type: 'http' | 'network' | 'parse'
  status?: number
  message: string
  data?: T
  response?: Response
}
export interface RequestOptions extends RequestInit {
  baseURL?: string
  timeout?: number // ms
  signal?: AbortSignal
  retry?: boolean
  retryCount?: number
}

export type BeforeRequest = (config: RequestOptions) => RequestOptions | Promise<RequestOptions>
export type AfterResponse = (response: Response) => Response | Promise<Response>
export type ErrorInterceptor = (error: import('./error').HttpError) => void | Promise<void>

// request/HttpError.ts
export type HttpErrorCode =
  | 'HTTP_ERROR'
  | 'NETWORK_ERROR'
  | 'TIMEOUT'
  | 'ABORTED'
  | 'UNKNOWN'

