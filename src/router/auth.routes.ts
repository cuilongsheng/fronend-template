// src/routes/auth.routes.ts
import { lazy } from 'react'
import type { RouteObject } from 'react-router-dom'
import { loginAction } from './actions/login.action'

export const authRoutes: RouteObject[] = [
  {
    path: '/',
    Component: lazy(() => import('@/layouts/AuthLayout')),
    children: [
      {
        path: 'login',
        Component: lazy(() => import('@/pages/login')),
        action: loginAction
      },
      {
        path: 'register',
        Component: lazy(() => import('@/pages/register')),
      },
    ],
  },
]