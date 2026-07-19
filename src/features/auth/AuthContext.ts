'use client'

import { createContext, useContext } from 'react'
import type { Role } from './roles'

export interface AuthUser {
  name: string
  email: string
}

export interface AuthContextValue {
  ready: boolean
  isAuthenticated: boolean
  user: AuthUser | null
  role: Role | null
  producer: string | null
  usingAzure: boolean
  loginWithMicrosoft: () => void
  loginAsDev: (email: string, name?: string) => void
  logout: () => void
}

export const AuthContext = createContext<AuthContextValue | null>(null)

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }

  return context
}
