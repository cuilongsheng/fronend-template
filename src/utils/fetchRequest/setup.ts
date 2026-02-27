// request/setup.ts
import { addBeforeRequest, addAfterResponse, addErrorInterceptor } from './interceptors'
// import { authStore } from '@/store/auth'

// 1️⃣ 请求拦截器：只做 token 注入
addBeforeRequest((config) => {
  // const token = authStore.getToken()
  const token = 'Token'

  if (token) {
    config.headers = {
      ...config.headers,
      Authorization: `Bearer ${token}`,
    }
  }

  return config
})

// 2️⃣ 响应拦截器：只观察，不终结
addAfterResponse((response) => {
  if (response.status === 403) {
    // 权限不足，不是未登录
    // 只做副作用
    console.warn('Permission denied')
    // showToast('没有权限访问')
  }

  return response
})

// 3️⃣ 错误拦截器：唯一能“拍板”的地方
addErrorInterceptor((err) => {
  // err 可能是 Response，也可能是 Error
  if (err instanceof Response && err.status === 401) {
    // authStore.logout()
    // redirectToLogin()
  }

  throw err
})
