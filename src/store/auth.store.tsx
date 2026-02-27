import type { User } from '@/types/user'
import {create} from 'zustand'

interface AuthState {
  user: User | null;
  setUser: (user: User | null) => void;
  clear: () => void;
  isAuthenticated: () => boolean;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  setUser: () => set({user: null}),
  clear: () => set({user: null}),
  isAuthenticated: () => !!get().user
}))