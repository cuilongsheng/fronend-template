import { getUserInfo } from '@/api/auth';
import { redirect } from 'react-router-dom'
import {useAuthStore} from '@/store/auth.store'

export async function requireAuthLoader() {
  const { isAuthenticated, setUser} = useAuthStore.getState()
  if (isAuthenticated()) {
    return null
  }
  try {
    const user = await getUserInfo()
    console.log('user',user)
    !!user && setUser(user)
    return null
  } catch {
    throw redirect('/login')
  }
}