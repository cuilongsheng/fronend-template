import { request } from './request'
import type { RequestOptions } from './types'

const withJsonHeaders = (headers?: RequestOptions['headers']) => {
  const h = new Headers(headers)
  if (!h.has('Content-Type')) h.set('Content-Type', 'application/json')
  return h
}

export const get = async <T = any>(url: string, options?: RequestOptions): Promise<T> =>
  request<T>(url, { ...options, method: 'GET' })

export const post = async <T = any>(
  url: string,
  body?: unknown,
  options?: RequestOptions
): Promise<T> => {
  const headers = withJsonHeaders(options?.headers)
  return request<T>(url, {
    ...options,
    method: 'POST',
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  })
}

export const put = async <T = any>(
  url: string,
  body?: unknown,
  options?: RequestOptions
): Promise<T> => {
  const headers = withJsonHeaders(options?.headers)
  return request<T>(url, {
    ...options,
    method: 'PUT',
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  })
}

export const del = async <T = any>(
  url: string,
  body?: unknown,
  options?: RequestOptions
): Promise<T> => {
  const headers = withJsonHeaders(options?.headers)
  return request<T>(url, {
    ...options,
    method: 'DELETE',
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  })
}

