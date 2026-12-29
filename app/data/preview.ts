import { products } from './catalog'

// Shared placeholders until the catalog and order APIs are connected.
export const phones = products.filter((p) => p.category === 'Smartphones')
export const cartItems = products.filter((p) => ['apple-airpods', 'iphone-13-pro'].includes(p.slug))
export const subtotal = cartItems.reduce((sum, p) => sum + p.price, 0)
export const demoOrder = { id: '96459761', date: '17 Jan 2026', total: subtotal }
