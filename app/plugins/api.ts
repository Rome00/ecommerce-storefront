export default defineNuxtPlugin(() => {
  const endpoint = new URL(useRuntimeConfig().public.apiEndpoint)
  const requestUrl = useRequestURL()
  const localHosts = ['localhost', '127.0.0.1']
  if (localHosts.includes(endpoint.hostname) && localHosts.includes(requestUrl.hostname)) {
    endpoint.hostname = requestUrl.hostname
  }

  const cookie = import.meta.server ? useRequestHeaders(['cookie']).cookie : undefined
  const defaults = {
    credentials: 'include' as const,
    timeout: 15000,
    retry: 0,
    redirect: 'error' as const,
    headers: { Accept: 'application/json' },
  }

  let pendingCsrf: Promise<void> | undefined
  function csrfCookie() {
    if (import.meta.server) throw new Error('Initialize the session in the browser.')
    pendingCsrf ??= $fetch<void>('/sanctum/csrf-cookie', {
      ...defaults,
      baseURL: endpoint.origin,
    }).finally(() => {
      pendingCsrf = undefined
    })
    return pendingCsrf
  }

  const api = $fetch.create({
    ...defaults,
    baseURL: endpoint.href,
    async onRequest({ request, options }) {
      if (
        typeof request !== 'string' ||
        !/^\/?[\w-]/.test(request) ||
        request.includes(':') ||
        options.baseURL !== endpoint.href
      ) {
        throw new Error('Use a relative storefront API path.')
      }

      const write = !['GET', 'HEAD', 'OPTIONS'].includes(options.method ?? 'GET')
      if (import.meta.server) {
        if (write) throw new Error('Submit storefront forms in the browser.')
        if (cookie) options.headers.set('cookie', cookie)
        options.headers.set('Origin', requestUrl.origin)
        return
      }

      if (write) {
        // Read the current cookie after Sanctum has set it, including after session rotation.
        if (!readXsrf()) await csrfCookie()
        const token = readXsrf()
        if (!token) throw new Error('Missing XSRF-TOKEN. Check the API host and cookie settings.')
        options.headers.set('X-XSRF-TOKEN', token)
      }
    },
  })

  return { provide: { api, csrfCookie } }
})

function readXsrf() {
  const value = document.cookie.match(/(?:^|;\s*)XSRF-TOKEN=([^;]+)/)?.[1]
  return value && decodeURIComponent(value)
}
