import type { IPagination } from '@/types/common'
import type { User } from '@/types/user'
import { http } from '@/utils/request'

export const getUsers = (params: IPagination) => http.get('/users', {params})

export const createUser = (data: User) => http.post('/users', data)

export const updateUser = (id: string, data: User) => http.patch(`/users/${id}`, data)

export const deleteUser = (id: string) => http.delete(`/users/${id}`)
