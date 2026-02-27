import { QueryClient } from '@tanstack/react-query'
import { HttpError } from './request'
/**
 * React Query
 * ToC 项目
 * 高频数据
 * 复杂分页
 * 多组件共享
 * 乐观更新
 * 移动端
 * 登录：queryClient.invalidateQueries()
 * 登出：必须清理缓存 queryClient.clear()
 */
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
      staleTime: 1000 * 60, // 数据新鲜度
      gcTime: 1000 * 60 * 5, // GC 机制 5 分钟没人订阅 → 自动销毁缓存
      throwOnError: (error) => {
        // 只让严重错误进入 Router 错误边界
        if (error instanceof HttpError) {
          return error.status >= 500
        }

        return false
      },
    },
    mutations: {
      throwOnError: true,
    },
  },
})