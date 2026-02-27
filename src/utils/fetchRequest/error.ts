export type HttpErrorCode =
  | 'HTTP_ERROR'
  | 'NETWORK_ERROR'
  | 'TIMEOUT'
  | 'ABORTED'
  | 'UNKNOWN'

export class HttpError extends Error {
  override readonly name = 'HttpError'
  readonly status?: number | undefined
  readonly code: HttpErrorCode
  readonly response?: Response | undefined
  readonly data?: any
  readonly config?: any

  constructor(options: {
    message: string
    status?: number
    code: HttpErrorCode
    response?: Response
    data?: any
    config?: any
  }) {
    super(options.message)
    this.status = options.status
    this.code = options.code
    this.response = options.response
    this.data = options.data
    this.config = options.config
  }
}
export const createHttpError = async (err: any): Promise<HttpError> => {
  if (err instanceof Response) {
    let data: any = null
    try {
      const text = await err.clone().text()
      data = text ? JSON.parse(text) : null
    } catch {}
    return new HttpError({
      message: data?.message || err.statusText || 'Request Error',
      status: err.status,
      code: 'HTTP_ERROR',
      response: err,
      data,
    })
  }

  if (err?.name === 'AbortError') {
    return new HttpError({ message: 'Request aborted', code: 'ABORTED' })
  }

  if (err instanceof Error) {
    return new HttpError({ message: err.message || 'Network Error', code: 'NETWORK_ERROR' })
  }

  return new HttpError({ message: 'Unknown error', code: 'UNKNOWN' })
}
