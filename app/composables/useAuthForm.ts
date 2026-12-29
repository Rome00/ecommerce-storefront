import { FetchError } from 'ofetch'

type ValidationResponse = { message?: string; errors?: Record<string, string[]> }

export function useAuthForm(submit: (values: Record<string, string>) => Promise<void>) {
  const pending = ref(false)
  const errors = ref<Record<string, string[]>>({})
  const message = ref('')

  async function handleSubmit(values: Record<string, string>) {
    if (pending.value) return
    pending.value = true
    message.value = ''
    errors.value = {}
    try {
      await submit(values)
    } catch (error) {
      if (error instanceof FetchError && error.status === 422) {
        const data: ValidationResponse = error.data ?? {}
        errors.value = data.errors ?? {}
        if (!Object.keys(errors.value).length) message.value = data.message || 'Check your details.'
      } else if (error instanceof FetchError && error.status === 419) {
        message.value = 'Your session expired. Please try again.'
      } else {
        message.value = 'Unable to reach the account service. Please try again.'
      }
      return
    } finally {
      pending.value = false
    }
    await navigateTo('/account', { replace: true })
  }
  return { pending, errors, message, handleSubmit }
}
