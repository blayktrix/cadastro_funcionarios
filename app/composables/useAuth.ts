import { createClient } from '@supabase/supabase-js'
import type { User, Session } from '@supabase/supabase-js'

export const useAuth = () => {
  const config = useRuntimeConfig()
  const user = useState<User | null>('user', () => null)
  const session = useState<Session | null>('session', () => null)
  const loading = useState<boolean>('auth-loading', () => false)
  const error = useState<string | null>('auth-error', () => null)

  // Inicializar cliente Supabase
  const supabase = createClient(
    config.public.supabaseUrl,
    config.public.supabaseKey
  )

  // Login com email e senha
  const signIn = async (email: string, password: string) => {
    try {
      loading.value = true
      error.value = null

      const { data, error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password,
      })

      if (signInError) {
        error.value = signInError.message
        return { success: false, error: signInError.message }
      }

      user.value = data.user
      session.value = data.session

      return { success: true, user: data.user }
    } catch (err: any) {
      error.value = err.message || 'Erro ao fazer login'
      return { success: false, error: error.value }
    } finally {
      loading.value = false
    }
  }

  // Cadastro com email e senha
  const signUp = async (email: string, password: string, metadata?: any) => {
    try {
      loading.value = true
      error.value = null

      const { data, error: signUpError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: metadata,
        },
      })

      if (signUpError) {
        error.value = signUpError.message
        return { success: false, error: signUpError.message }
      }

      user.value = data.user
      session.value = data.session

      return { success: true, user: data.user }
    } catch (err: any) {
      error.value = err.message || 'Erro ao criar conta'
      return { success: false, error: error.value }
    } finally {
      loading.value = false
    }
  }

  // Logout
  const signOut = async () => {
    try {
      loading.value = true
      error.value = null

      const { error: signOutError } = await supabase.auth.signOut()

      if (signOutError) {
        error.value = signOutError.message
        return { success: false, error: signOutError.message }
      }

      user.value = null
      session.value = null

      return { success: true }
    } catch (err: any) {
      error.value = err.message || 'Erro ao fazer logout'
      return { success: false, error: error.value }
    } finally {
      loading.value = false
    }
  }

  // Obter sessão atual
  const getSession = async () => {
    try {
      const { data, error: sessionError } = await supabase.auth.getSession()

      if (sessionError) {
        error.value = sessionError.message
        return null
      }

      session.value = data.session
      user.value = data.session?.user || null

      return data.session
    } catch (err: any) {
      error.value = err.message || 'Erro ao obter sessão'
      return null
    }
  }

  // Verificar se está autenticado
  const isAuthenticated = computed(() => !!user.value)

  // Resetar senha
  const resetPassword = async (email: string) => {
    try {
      loading.value = true
      error.value = null

      const { error: resetError } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/reset-password`,
      })

      if (resetError) {
        error.value = resetError.message
        return { success: false, error: resetError.message }
      }

      return { success: true }
    } catch (err: any) {
      error.value = err.message || 'Erro ao resetar senha'
      return { success: false, error: error.value }
    } finally {
      loading.value = false
    }
  }

  // Atualizar perfil do usuário
  const updateProfile = async (updates: any) => {
    try {
      loading.value = true
      error.value = null

      const { data, error: updateError } = await supabase.auth.updateUser({
        data: updates,
      })

      if (updateError) {
        error.value = updateError.message
        return { success: false, error: updateError.message }
      }

      user.value = data.user

      return { success: true, user: data.user }
    } catch (err: any) {
      error.value = err.message || 'Erro ao atualizar perfil'
      return { success: false, error: error.value }
    } finally {
      loading.value = false
    }
  }

  return {
    user,
    session,
    loading,
    error,
    isAuthenticated,
    signIn,
    signUp,
    signOut,
    getSession,
    resetPassword,
    updateProfile,
    supabase,
  }
}
