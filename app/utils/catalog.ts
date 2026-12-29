import type { ProductSummary } from '~/interfaces/Product'
const currency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
})
export const formatPrice = (price: string | number) => currency.format(Number(price))
export function catalogCard(item: ProductSummary) {
  return {
    name: item.title,
    slug: item.slug,
    href: '/products/' + encodeURIComponent(item.slug),
    image: item.image_url,
    price: item.price,
    discount: item.discount,
    previous: item.compare_at_price,
    rating: item.rating,
    reviews_count: item.reviews_count,
  }
}
export type CatalogCard = Partial<Pick<ProductSummary, 'rating' | 'reviews_count'>> &
  Omit<ReturnType<typeof catalogCard>, 'rating' | 'reviews_count'>
