// request/interceptors.ts
import type { RequestOptions, BeforeRequest, AfterResponse, ErrorInterceptor } from './types'
import type { HttpError } from './error'

const beforeInterceptors: BeforeRequest[] = []
const afterInterceptors: AfterResponse[] = []
const errorInterceptors: ErrorInterceptor[] = []

export const addBeforeRequest = (fn: BeforeRequest) => beforeInterceptors.push(fn)
export const addAfterResponse = (fn: AfterResponse) => afterInterceptors.push(fn)
export const addErrorInterceptor = (fn: ErrorInterceptor) => errorInterceptors.push(fn)

export const runBeforeRequest = async (config: RequestOptions) => {
  let cfg = config
  for (const fn of beforeInterceptors) {
    cfg = await fn(cfg)
  }
  return cfg
}

export const runAfterResponse = async (response: Response) => {
  let res = response
  for (const fn of afterInterceptors) {
    res = await fn(res) // Promise<Response>
  }
  return res
}

export const runErrorInterceptors = async (error: HttpError): Promise<never> => {
  for (const fn of errorInterceptors) {
    await fn(error)
  }
  throw error
}
