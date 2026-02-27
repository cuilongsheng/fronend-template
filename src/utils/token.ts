const ACCESS_TOKEN_KEY = 'ACCESS_TOKEN'

let accessToken: string | null = localStorage.getItem(ACCESS_TOKEN_KEY)

/**
 * 设置token
 */
export const setAccessToken = (token: string) => {
  accessToken = token;
  localStorage.setItem(ACCESS_TOKEN_KEY, token)
}
/**
 * 查询token
 */
export const getAccessToken = () => {
  return accessToken
}
/**
 * 清除token
 */
export function clearAccessToken() {
  accessToken = null
  localStorage.removeItem(ACCESS_TOKEN_KEY)
}