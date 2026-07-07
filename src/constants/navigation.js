import categories from '@/data/categories'

export const NAV_LINKS = [
  { label: 'Shop Tees', href: '/shop' },
  { label: 'New Arrivals', href: '/shop?sort=newest' },
  { label: 'Best Sellers', href: '/shop?tag=bestseller' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
]

export const MEGA_MENU = {
  categories: categories.map((cat) => ({
    label: cat.name,
    slug: cat.slug,
    image: cat.image.replace('w=800', 'w=400'),
  })),
  collections: [
    { label: 'Summer Tees', href: '/shop?tag=trending' },
    { label: 'Limited Edition', href: '/shop?tag=limited' },
    { label: 'Everyday Essentials', href: '/category/regular-t-shirts' },
    { label: 'Streetwear Fits', href: '/category/oversized-t-shirts' },
  ],
}

export const SORT_OPTIONS = [
  { label: 'Featured', value: 'featured' },
  { label: 'Newest', value: 'newest' },
  { label: 'Price: Low to High', value: 'price-asc' },
  { label: 'Price: High to Low', value: 'price-desc' },
  { label: 'Best Rating', value: 'rating' },
  { label: 'Best Selling', value: 'bestseller' },
]

export const FILTER_COLORS = [
  { name: 'Black', hex: '#111827' },
  { name: 'White', hex: '#FFFFFF' },
  { name: 'Navy', hex: '#1E3A5F' },
  { name: 'Grey', hex: '#9CA3AF' },
  { name: 'Beige', hex: '#D4C4A8' },
  { name: 'Olive', hex: '#6B7C3E' },
  { name: 'Burgundy', hex: '#722F37' },
  { name: 'Blue', hex: '#2563EB' },
]

export const FILTER_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL']

export const TRENDING_SEARCHES = [
  'Oversized T-Shirt',
  'Black Tee',
  'Graphic T-Shirt',
  'Vintage Wash',
  'Polo T-Shirt',
  'Premium Cotton',
]

export const TRUST_BADGES = [
  { icon: 'Truck', label: 'Free Shipping', sub: 'On tee orders above ₹999' },
  { icon: 'Shield', label: 'Secure Checkout', sub: '100% protected payments' },
  { icon: 'RotateCcw', label: 'Easy Returns', sub: '30-day return on all tees' },
  { icon: 'Award', label: 'Premium Cotton', sub: '180–260 GSM fabrics' },
]

export const PAYMENT_METHODS = ['Visa', 'Mastercard', 'RuPay', 'UPI', 'Google Pay', 'PhonePe', 'Paytm', 'Razorpay']

export const FAQ_ITEMS = [
  { q: 'What is your return policy?', a: 'We offer a 30-day hassle-free return policy on all unworn t-shirts with original tags attached.' },
  { q: 'How long does shipping take?', a: 'Standard shipping takes 3-5 business days. Express shipping (1-2 days) is available at checkout.' },
  { q: 'Do you offer Cash on Delivery?', a: 'Yes, COD is available for orders up to ₹5,000 across most pin codes in India.' },
  { q: 'How do I find my t-shirt size?', a: 'We offer sizes XS through XXL. Each product page includes fit notes and fabric weight to help you choose.' },
  { q: 'What fabrics do you use?', a: 'Our tees range from 180 GSM everyday cotton to 260 GSM heavyweight oversized fits. Premium lines use Pima and Supima cotton.' },
  { q: 'Will my t-shirt shrink after washing?', a: 'Yes — all our cotton tees are pre-shrunk and wash-tested. Follow the care label for best results.' },
]
