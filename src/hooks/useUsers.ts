import { useQuery, useMutation, useQueryClient, keepPreviousData } from '@tanstack/react-query'
import * as api from '@/api/users'
import type { IPagination } from '@/types/common'
import type { User } from '@/types/user'

const query_key = 'users'
export const useUsers = (page: number, pageSize:  number) => {
  
  return useQuery({
    queryKey: [query_key, page, pageSize],
    queryFn: () => api.getUsers({pageIndex: page, pageNumber: pageSize}),
    placeholderData: keepPreviousData,
    staleTime: 5 * 60 * 1000
  })
}

export const useCreateUser = () => {
  const qc = useQueryClient()

  return useMutation({
    mutationFn: api.createUser,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: [query_key] })
    },
  })
}

export const useUpdateUser = () => {
  const qc = useQueryClient()

  return useMutation({
    mutationFn: ({ id, data }: {id: string, data: User}) =>
      api.updateUser(id, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: [query_key] })
    },
  })
}

export const useDeleteUser = () => {
  const qc = useQueryClient()

  return useMutation({
    mutationFn: api.deleteUser,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: [query_key] })
    },
  })
}