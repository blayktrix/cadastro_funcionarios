export default defineNuxtPlugin(async () => {
  const { getSession } = useAuth()
  
  // Carregar sessão ao iniciar o app
  await getSession()
})
