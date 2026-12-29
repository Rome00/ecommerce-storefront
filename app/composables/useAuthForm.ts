import { FetchError } from 'ofetch'

type ValidationResponse = { message?: string; errors?: Record<string, string[]> }

export function useAuthForm(
  submit: (values: Record<string, string>) => Promise<void>,
  successMessage: string,
) {
  const pending = ref(false)
  const errors = ref<Record<string, string[]>>({})
  const toast = useToastStore()

  async function handleSubmit(values: Record<string, string>) {
    if (pending.value) return
    pending.value = true
    errors.value = {}
    try {
      await submit(values)
    } catch (error) {
      if (error instanceof FetchError && error.status === 422) {
        const data: ValidationResponse = error.data ?? {}
        errors.value = data.errors ?? {}
        if (!Object.keys(errors.value).length) toast.error(data.message || 'Check your details.')
      } else if (error instanceof FetchError && error.status === 419) {
        toast.warning('Your session expired. Please try again.')
      } else {
        toast.error('Unable to reach the account service. Please try again.')
      }
      return
    } finally {
      pending.value = false
    }
    toast.success(successMessage)
    await navigateTo('/account', { replace: true })
  }
  return { pending, errors, handleSubmit }
}
