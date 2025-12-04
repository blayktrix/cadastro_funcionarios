export default defineNuxtRouteMiddleware(async (to) => {
  // Rotas públicas que não precisam de autenticação
  const publicRoutes = ['/login', '/novocadastro']
  
  // Verifica se a rota atual é pública
  const isPublicRoute = publicRoutes.includes(to.path)
  
  // Obtém o estado de autenticação
  const { getSession, isAuthenticated } = useAuth()
  
  // Verifica a sessão atual
  await getSession()
  
  // Se o usuário está autenticado e tenta acessar uma rota pública
  if (isAuthenticated.value && isPublicRoute) {
    return navigateTo('/')
  }
  
  // Se o usuário não está autenticado e tenta acessar uma rota protegida
  if (!isAuthenticated.value && !isPublicRoute) {
    return navigateTo('/login')
  }
})
