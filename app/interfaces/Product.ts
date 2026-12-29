export interface ProductSummary {
  rating?: number | null
  reviews_count?: number
  id: number
  title: string
  slug: string
  image_url: string | null
  price: string | number
  compare_at_price: string | number | null
  discount: number | null
}
export interface ProductDetails extends ProductSummary {
  description: string | null
}
export interface ProductPage {
  data: ProductSummary[]
  meta: { current_page: number; last_page: number; total: number }
}
