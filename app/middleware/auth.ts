export default defineNuxtRouteMiddleware(async (to, from) => {
  const { user, getSession } = useAuth()

  // Verificar se há uma sessão válida
  if (!user.value) {
    await getSession()
  }

  // Se não estiver autenticado, redirecionar para login
  if (!user.value) {
    return navigateTo('/login')
  }
})
