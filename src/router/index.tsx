import { createBrowserRouter, Outlet } from 'react-router-dom'
import { authRoutes } from './auth.routes'
import { appRoutes } from './app.routes'
import Loading from '@/components/Loading'
import { lazy } from 'react'
import publicRoutes from './public.routes'

const RootLayout = () => <Outlet />
export const router = createBrowserRouter([
  {
    path: '/',
    Component: RootLayout,
    hydrateFallbackElement: <Loading />, // 全局loding
    children: [
      ...authRoutes,
      ...appRoutes,
      ...publicRoutes,
      {
        path: '*',
        Component: lazy(() => import('@/pages/error/404')),
      },
    ],
  },
])