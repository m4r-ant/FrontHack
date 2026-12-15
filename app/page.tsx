'use client'

import { AuthForm } from '@/components/auth-form'
import { Dashboard } from '@/components/dashboard'
import { useAuth } from '@/hooks/use-auth'

export default function Home() {
  const { user, loading, login, logout } = useAuth()

  if (loading) return null

  if (!user) {
    return <AuthForm onLogin={login} />
  }

  return <Dashboard user={user} onLogout={logout} />
}
