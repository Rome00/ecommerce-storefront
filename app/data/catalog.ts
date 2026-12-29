export const products = [
  {
    slug: 'apple-macbook-pro-14-inch-space-grey',
    name: 'MacBook Pro 14″',
    category: 'Laptops',
    price: 1299,
  },
  {
    slug: 'iphone-13-pro',
    name: 'iPhone 13 Pro',
    brand: 'Apple',
    category: 'Smartphones',
    price: 699,
  },
  {
    slug: 'apple-airpods-max-silver',
    name: 'AirPods Max',
    category: 'Mobile accessories',
    price: 449,
  },
  { slug: 'ipad-mini-2021-starlight', name: 'iPad mini', category: 'Tablets', price: 399 },
  {
    slug: 'apple-watch-series-4-gold',
    name: 'Apple Watch Series 4',
    category: 'Mobile accessories',
    price: 229,
  },
  {
    slug: 'samsung-galaxy-s10',
    brand: 'Samsung',
    name: 'Samsung Galaxy S10',
    category: 'Smartphones',
    price: 259,
  },
  { slug: 'apple-airpods', name: 'Apple AirPods', category: 'Mobile accessories', price: 129 },
  {
    slug: 'samsung-galaxy-s8',
    brand: 'Samsung',
    name: 'Samsung Galaxy S8',
    category: 'Smartphones',
    price: 199,
  },
].map((product) => ({
  ...product,
  image: '/demo/' + product.slug + '.webp',
  href: '/products?search=' + encodeURIComponent(product.name),
}))
export type Product = (typeof products)[number]
export const categories = [...new Set(products.map((p) => p.category))]
