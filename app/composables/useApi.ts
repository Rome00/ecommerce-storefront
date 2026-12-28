type FetchOptions = NonNullable<Parameters<typeof $fetch>[1]>
type ApiOptions = Pick<FetchOptions, 'params' | 'headers' | 'signal' | 'timeout'>
type Body = FetchOptions['body']

// Capture this Nuxt request's client before any await, including in Pinia actions.
export function useApi() {
  const { $api } = useNuxtApp()

  function write<T>(
    method: 'POST' | 'PUT' | 'PATCH',
    path: string,
    body?: Body,
    options?: ApiOptions,
  ) {
    return $api<T>(path, { ...options, method, body })
  }

  return {
    get: <T = unknown>(path: string, options?: ApiOptions) =>
      $api<T>(path, { ...options, method: 'GET' }),
    post: <T = unknown>(path: string, body?: Body, options?: ApiOptions) =>
      write<T>('POST', path, body, options),
    put: <T = unknown>(path: string, body?: Body, options?: ApiOptions) =>
      write<T>('PUT', path, body, options),
    patch: <T = unknown>(path: string, body?: Body, options?: ApiOptions) =>
      write<T>('PATCH', path, body, options),
    delete: <T = void>(path: string, options?: ApiOptions) =>
      $api<T>(path, { ...options, method: 'DELETE' }),
  }
}
