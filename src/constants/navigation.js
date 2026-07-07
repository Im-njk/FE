export const NAV_LINKS = [
  { label: 'Shop', href: '/shop' },
  { label: 'New Arrivals', href: '/shop?sort=newest' },
  { label: 'Best Sellers', href: '/shop?tag=bestseller' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
]

export const MEGA_MENU = {
  categories: [
    { label: 'Oversized T-Shirts', slug: 'oversized-t-shirts', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&auto=format&fit=crop' },
    { label: 'Regular T-Shirts', slug: 'regular-t-shirts', image: 'https://images.unsplash.com/photo-1583743814966-6a5c4d60b962?w=400&auto=format&fit=crop' },
    { label: 'Hoodies', slug: 'hoodies', image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&auto=format&fit=crop' },
    { label: 'Sweatshirts', slug: 'sweatshirts', image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400&auto=format&fit=crop' },
    { label: 'Polo T-Shirts', slug: 'polo-t-shirts', image: 'https://images.unsplash.com/photo-1625914586608-14baf57abc05?w=400&auto=format&fit=crop' },
    { label: 'Mugs', slug: 'mugs', image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca0d?w=400&auto=format&fit=crop' },
    { label: 'Tote Bags', slug: 'tote-bags', image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=400&auto=format&fit=crop' },
    { label: 'Phone Cases', slug: 'phone-cases', image: 'https://images.unsplash.com/photo-1601784551445-20e9e07cdbdb?w=400&auto=format&fit=crop' },
  ],
  collections: [
    { label: 'Summer Collection', href: '/shop?collection=summer' },
    { label: 'Limited Edition', href: '/shop?tag=limited' },
    { label: 'Essentials', href: '/shop?collection=essentials' },
    { label: 'Streetwear', href: '/shop?collection=streetwear' },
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
  'Oversized Hoodie',
  'Black T-Shirt',
  'Summer Collection',
  'Limited Edition',
  'Polo Shirt',
  'Tote Bag',
]

export const TRUST_BADGES = [
  { icon: 'Truck', label: 'Free Shipping', sub: 'On orders above ₹999' },
  { icon: 'Shield', label: 'Secure Checkout', sub: '100% protected payments' },
  { icon: 'RotateCcw', label: 'Easy Returns', sub: '30-day return policy' },
  { icon: 'Award', label: 'Premium Quality', sub: 'Crafted with care' },
]

export const PAYMENT_METHODS = ['Visa', 'Mastercard', 'RuPay', 'UPI', 'Google Pay', 'PhonePe', 'Paytm', 'Razorpay']

export const FAQ_ITEMS = [
  { q: 'What is your return policy?', a: 'We offer a 30-day hassle-free return policy on all unused items with original tags attached.' },
  { q: 'How long does shipping take?', a: 'Standard shipping takes 3-5 business days. Express shipping (1-2 days) is available at checkout.' },
  { q: 'Do you offer Cash on Delivery?', a: 'Yes, COD is available for orders up to ₹5,000 across most pin codes in India.' },
  { q: 'How do I track my order?', a: 'Once shipped, you\'ll receive a tracking link via email and SMS. You can also track from your account.' },
  { q: 'What sizes do you offer?', a: 'We offer sizes XS through XXL. Check our size guide on each product page for detailed measurements.' },
  { q: 'Are your products pre-shrunk?', a: 'Yes, all our cotton products are pre-shrunk and quality tested for durability.' },
]
