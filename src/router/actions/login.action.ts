import { redirect } from 'react-router'
import type { ActionFunctionArgs } from 'react-router-dom'
import { login } from '@/api/auth'
import { setAccessToken } from '@/utils/token'

export async function loginAction({ request }: ActionFunctionArgs) {
  const formData = await request.formData()
  const email = formData.get('email') as string
  const password = formData.get('password') as string

  try {
    const res = await login({ email, password })
    console.log('res', res, request)
    const { access_token } = res
    setAccessToken(access_token)
    const url = new URL(request.url)
    const redirectTo = url.searchParams.get('redirect') || '/dashboard'

    return redirect(redirectTo)
  } catch (error) {
    return {
      error: error instanceof Error ? error.message : '登录失败',
    }
  }
}
