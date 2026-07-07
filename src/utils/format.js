import brand from '@/config/brand'

export function formatPrice(amount) {
  return `${brand.currencySymbol}${amount.toLocaleString('en-IN')}`
}

export function calculateDiscount(price, oldPrice) {
  if (!oldPrice || oldPrice <= price) return 0
  return Math.round(((oldPrice - price) / oldPrice) * 100)
}

export function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function delay(ms = 400) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export function generateId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}
