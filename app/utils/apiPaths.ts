// utils/apiPaths.ts
export const API_PATHS = {
  AUTH: {
    LOGIN: 'login',
    REGISTER: 'register',
    FORGOT_PASSWORD: 'forgot-password',
    RESEND_VERIFICATION: 'email/verify/resend',
    RESET_PASSWORD: 'reset-password',
    LOGOUT: 'logout',
    ME: 'user',
  },
  PRODUCTS: {
    LIST: 'products',
    DETAIL: (slug: string | number) => `products/${slug}`,
  },
  CART: {
    GET: 'cart',
    ITEMS: 'cart/items',
  },
} as const
