export interface RouterContext {
  user?: {
    id: string
    role: 'admin' | 'user'
  }
}
