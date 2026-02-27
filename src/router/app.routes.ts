// src/routes/app.routes.ts
import { lazy } from 'react'
import type { RouteObject } from 'react-router-dom'
import {requireAuthLoader} from './loaders/requireAuth.loader'
import RootErrorBoundary from '@/pages/error/RootErrorBoundary'

export const appRoutes: RouteObject[] = [
  {
    path: '/',
    Component: lazy(() => import('@/layouts/AppLayout')),
    ErrorBoundary: RootErrorBoundary,
    loader: requireAuthLoader,
    children: [
      {
        path: 'dashboard',
        Component: lazy(() => import('@/pages/dashboard')),
      },
      {
        path: 'users',
        Component: lazy(() => import('@/pages/users')),
      },
      {
        path: 'chatbot',
        Component: lazy(() => import('@/pages/chatbot')),
      },
    ],
  },
]