import { delay } from '@/utils/format'
import products, {
  getProductBySlug,
  getProductsByCategory,
  getProductsByTag,
  getNewArrivals,
  getTrending,
  getBestSellers,
  getLimited,
  searchProducts,
  getRelatedProducts,
} from '@/data/products'
import categories from '@/data/categories'
import reviews, { productReviews } from '@/data/reviews'
import orders from '@/data/orders'
import coupons from '@/data/coupons'

export async function fetchProducts(filters = {}) {
  await delay(300)
  let result = [...products]

  if (filters.category) {
    result = result.filter((p) => p.category === filters.category)
  }
  if (filters.tag) {
    result = result.filter((p) => p.tags.includes(filters.tag))
  }
  if (filters.search) {
    result = searchProducts(filters.search)
  }
  if (filters.minPrice) {
    result = result.filter((p) => p.price >= filters.minPrice)
  }
  if (filters.maxPrice) {
    result = result.filter((p) => p.price <= filters.maxPrice)
  }
  if (filters.colors?.length) {
    result = result.filter((p) =>
      p.colors.some((c) => filters.colors.includes(c.name))
    )
  }
  if (filters.sizes?.length) {
    result = result.filter((p) =>
      p.sizes.some((s) => filters.sizes.includes(s))
    )
  }
  if (filters.inStock) {
    result = result.filter((p) => p.inStock)
  }
  if (filters.brand) {
    result = result.filter((p) => p.brand === filters.brand)
  }

  switch (filters.sort) {
    case 'newest':
      result = result.filter((p) => p.tags.includes('new')).concat(
        result.filter((p) => !p.tags.includes('new'))
      )
      break
    case 'price-asc':
      result.sort((a, b) => a.price - b.price)
      break
    case 'price-desc':
      result.sort((a, b) => b.price - a.price)
      break
    case 'rating':
      result.sort((a, b) => b.rating - a.rating)
      break
    case 'bestseller':
      result.sort((a, b) => {
        const aB = a.tags.includes('bestseller') ? 1 : 0
        const bB = b.tags.includes('bestseller') ? 1 : 0
        return bB - aB
      })
      break
    default:
      break
  }

  const page = filters.page || 1
  const limit = filters.limit || 12
  const start = (page - 1) * limit
  const paginated = result.slice(start, start + limit)

  return {
    products: paginated,
    total: result.length,
    page,
    totalPages: Math.ceil(result.length / limit),
  }
}

export async function fetchProduct(slug) {
  await delay(200)
  const product = getProductBySlug(slug)
  if (!product) throw new Error('Product not found')
  return product
}

export async function fetchCategories() {
  await delay(200)
  return categories
}

export async function fetchCategory(slug) {
  await delay(200)
  return categories.find((c) => c.slug === slug)
}

export async function fetchNewArrivals() {
  await delay(250)
  return getNewArrivals()
}

export async function fetchTrending() {
  await delay(250)
  return getTrending()
}

export async function fetchBestSellers() {
  await delay(250)
  return getBestSellers()
}

export async function fetchLimited() {
  await delay(250)
  return getLimited()
}

export async function fetchReviews() {
  await delay(200)
  return reviews
}

export async function fetchProductReviews() {
  await delay(200)
  return productReviews
}

export async function fetchRelatedProducts(slug) {
  await delay(200)
  const product = getProductBySlug(slug)
  if (!product) return []
  return getRelatedProducts(product)
}

export async function searchProductsApi(query) {
  await delay(150)
  return searchProducts(query)
}

export async function fetchOrders() {
  await delay(300)
  return orders
}

export async function fetchOrder(id) {
  await delay(200)
  const order = orders.find((o) => o.id === id)
  if (!order) throw new Error('Order not found')
  return order
}

export async function validateCoupon(code, subtotal) {
  await delay(200)
  const coupon = coupons.find((c) => c.code.toUpperCase() === code.toUpperCase())
  if (!coupon) return { valid: false, message: 'Invalid coupon code' }
  if (subtotal < coupon.minOrder) {
    return { valid: false, message: `Minimum order of ₹${coupon.minOrder} required` }
  }
  let discount = 0
  if (coupon.type === 'percentage') discount = Math.round(subtotal * coupon.discount / 100)
  else if (coupon.type === 'fixed') discount = coupon.discount
  return { valid: true, coupon, discount }
}

export { getProductsByCategory, getProductsByTag }
