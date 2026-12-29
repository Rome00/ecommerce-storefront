export default defineNuxtRouteMiddleware(async (to) => {
  const account = to.path === '/account' || to.path.startsWith('/account/')
  const guest = to.path === '/login' || to.path === '/register'
  if (!account && !guest) return

  const auth = useAuthStore()
  if (!auth.initialized) {
    try {
      await auth.restore()
    } catch {
      if (account)
        throw createError({ statusCode: 503, statusMessage: 'Account service unavailable' })
    }
  }
  if (account && !auth.user) return navigateTo('/login')
  if (guest && auth.user) return navigateTo('/account')
})
