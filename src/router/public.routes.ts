import { lazy } from 'react'
import type { RouteObject } from 'react-router-dom'

 const publicRoutes: RouteObject[] = [
  {
    path: '/',
    children: [
      {
        path: 'publicPages',
        Component: lazy(() => import('@/pages/publicPages')),
      }
    ],
  },
]
export default publicRoutes