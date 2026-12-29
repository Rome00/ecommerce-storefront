import { defineStore } from 'pinia'

interface User {
  id: number
  name: string
  email: string
  email_verified_at: string | null
  is_admin: boolean
}

type Credentials = { email: string; password: string }
type Registration = Credentials & { name: string; password_confirmation: string }

export const useAuthStore = defineStore('auth', () => {
  const api = useApi()
  const { $csrfCookie } = useNuxtApp()
  const user = ref<User | null>(null)
  const initialized = ref(false)

  async function restore() {
    try {
      const response = await api.get<{ user: User }>(API_PATHS.AUTH.ME)
      user.value = response.user
    } catch (error) {
      if (!(error instanceof Error && 'status' in error && error.status === 401)) throw error
      user.value = null
    }
    initialized.value = true
  }

  async function authenticate(
    path: string,
    payload: Registration | (Credentials & { remember: boolean }),
  ) {
    await $csrfCookie()
    const response = await api.post<{ user: User }>(path, payload)
    user.value = response.user
    initialized.value = true
  }

  function login(payload: Credentials & { remember: boolean }) {
    return authenticate(API_PATHS.AUTH.LOGIN, payload)
  }

  function register(payload: Registration) {
    return authenticate(API_PATHS.AUTH.REGISTER, payload)
  }

  async function logout() {
    await $csrfCookie()
    try {
      await api.post(API_PATHS.AUTH.LOGOUT)
    } catch (error) {
      if (!(error instanceof Error && 'status' in error && error.status === 401)) throw error
    }
    user.value = null
    initialized.value = true
  }

  return { user, initialized, login, register, restore, logout }
})
