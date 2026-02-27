import axios, {
  AxiosError,
  type AxiosInstance,
  type AxiosRequestConfig,
} from 'axios'
import { nanoid } from 'nanoid'
import type { ApiResponse } from '@/types/api'
import { getAccessToken, setAccessToken, clearAccessToken } from './token'

/**
 * 常量
 */
const AUTH_CONFIG = {
  REFRESH_URL: '/auth/refresh',
  TOKEN_EXPIRED_STATUS: 401,
  TIMEOUT: 10000,
  SUCCESS_CODE: 200, // 成功状态码
} as const

/**
 * 扩展 Config
 */
interface CustomConfig extends AxiosRequestConfig {
  _retry?: boolean
  skipAuth?: boolean
  metadata?: {
    startTime: number
    traceId: string
  }
}
/**
 * @description 扩展 Axios实例类型
 */
export interface CustomAxiosInstance extends AxiosInstance {
  get<T = any>(url: string, config?: CustomConfig): Promise<T>
  post<T = any>(url: string, data?: any, config?: CustomConfig): Promise<T>
  delete<T = any>(url: string, config?: CustomConfig): Promise<T>
  put<T = any>(url: string, data?: any, config?: CustomConfig): Promise<T>
}
/**
 * 错误类型
 */
export class BusinessError extends Error {
  code: number
  constructor( message: string,  code: number) {
    super(message)
    this.code = code;
    this.name = 'BusinessError'
    Object.setPrototypeOf(this, BusinessError.prototype)
  }
}

export class HttpError extends Error {
  status :number
  constructor( message: string, status: number) {
    super(message)
    this.status = status;
    this.name = 'HttpError'
    Object.setPrototypeOf(this, HttpError.prototype)
  }
}

/**
 * Refresh 管理
 */
let isRefreshing = false
let queue: {
  resolve: (token: string) => void
  reject: (err: any) => void
}[] = []

function flushQueue(error?: any, token?: string) {
  queue.forEach(p => {
    error ? p.reject(error) : p.resolve(token!)
  })
  queue = []
}

/**
 * 独立 refresh 实例（避免死循环）
 */
const refreshInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: AUTH_CONFIG.TIMEOUT,
  withCredentials: true,
})

async function refreshToken() {
  const res = await refreshInstance.post<ApiResponse<{ access_token: string }>>(
    AUTH_CONFIG.REFRESH_URL,
  )

  if (res.data.code !== AUTH_CONFIG.SUCCESS_CODE) {
    throw new Error('Refresh failed')
  }

  return res.data.data
}

/**
 * 创建主实例
 */
function createInstance(): CustomAxiosInstance {
  const instance = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL,
    timeout: AUTH_CONFIG.TIMEOUT,
    withCredentials: true,
    headers: {
      'Content-Type': 'application/json',
    },
  })

  /**
   * 请求拦截
   */
  instance.interceptors.request.use(config => {
    const c = config as CustomConfig

    c.metadata = {
      startTime: Date.now(),
      traceId: nanoid(),
    }

    config.headers = config.headers || {}

    config.headers['x-trace-id'] = c.metadata.traceId

    if (!c.skipAuth) {
      const token = getAccessToken()
      if (token) {
        config.headers['Authorization'] = `Bearer ${token}`
      }
    }

    return config
  })

  /**
   * 响应拦截
   */
  instance.interceptors.response.use(
    response => {
      const c = response.config as CustomConfig

      const duration = Date.now() - (c.metadata?.startTime ?? 0)

      if (duration > 3000) {
        console.warn(
          `[Slow Request] ${response.config.url} - ${duration}ms`,
        )
      }

      const res = response.data as ApiResponse<any>
      if (res.code === AUTH_CONFIG.SUCCESS_CODE) {
        return res.data
      }
      throw new BusinessError(res.message || '业务错误', res.code)
    },
    async (error: AxiosError) => {

      console.log('error', error)
      const original = error.config as CustomConfig

      if(!original) {
        throw new HttpError('未知错误', 0)
      }

      /**
       * 网络错误
       */
      if (!error.response) {
        throw new HttpError('网络异常，请检查网络连接', 0)
      }

      const status = error.response.status

      /**
       * 非 401
       */
      if (status !== AUTH_CONFIG.TOKEN_EXPIRED_STATUS) {
        throw new HttpError(getStatusMessage(status), status)
      }

      /**
       * refresh 本身失败
       */
      if (original?.url === AUTH_CONFIG.REFRESH_URL) {
        clearAccessToken()
        throw new HttpError('登录已过期，请重新登录', 401)
      }

      if (original._retry) {
        throw new HttpError('登录已过期，请重新登录', 401)
      }

      original._retry = true

      if (isRefreshing) {
        return new Promise<string>((resolve, reject) => {
          queue.push({ resolve, reject })
        }).then(token => {
          original.headers = original.headers || {}
          original.headers!['Authorization'] = `Bearer ${token}`
          return instance(original)
        })
      }

      isRefreshing = true

      try {
        const refreshRes = await refreshToken()
        console.log('newToken',refreshRes)
        const {access_token} = refreshRes!
        setAccessToken(access_token!)

        flushQueue(undefined, access_token)
        
        original.headers = original.headers || {}
        original.headers!['Authorization'] = `Bearer ${access_token}`
        return instance(original)
      } catch (err) {
        flushQueue(err)
        clearAccessToken()
        throw new HttpError('登录已过期，请重新登录', 401)
      } finally {
        isRefreshing = false
      }
    },
  )

  return instance
}

/**
 * 状态码提示
 */
function getStatusMessage(status: number) {
  const map: Record<number, string> = {
    400: '请求参数错误',
    401: '登录已过期，请重新登录',
    403: '没有权限访问',
    404: '资源不存在',
    500: '服务器错误',
  }
  return map[status] || '请求失败'
}

export const http = createInstance()