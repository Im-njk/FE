import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import { ArrowRight, Truck, Shield, RotateCcw, Award } from 'lucide-react'
import brand from '@/config/brand'
import { Button } from '@/components/ui/Button'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Rating } from '@/components/ui/Rating'
import { ProductCarousel } from '@/components/product/ProductCarousel'
import { QuickViewModal } from '@/components/product/QuickViewModal'
import { fetchNewArrivals, fetchTrending, fetchBestSellers, fetchLimited, fetchCategories, fetchReviews } from '@/services/api/products'
import { TRUST_BADGES } from '@/constants/navigation'
import { HERO_IMAGE, LIMITED_COLLECTION_IMAGE } from '@/constants/images'
import { slideUp, staggerContainer } from '@/animations/variants'

const trustIcons = { Truck, Shield, RotateCcw, Award }

const promoBanners = [
  { title: 'Summer Tees', subtitle: 'Up to 40% off select styles', href: '/shop?tag=trending', image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&auto=format&fit=crop' },
  { title: 'New Drops', subtitle: 'Fresh tees every week', href: '/shop?sort=newest', image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&auto=format&fit=crop' },
]

const instagramImages = [
  'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=400&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=400&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=400&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=400&auto=format&fit=crop',
]

export default function HomePage() {
  const [quickView, setQuickView] = useState(null)
  const { data: newArrivals = [] } = useQuery({ queryKey: ['newArrivals'], queryFn: fetchNewArrivals })
  const { data: trending = [] } = useQuery({ queryKey: ['trending'], queryFn: fetchTrending })
  const { data: bestSellers = [] } = useQuery({ queryKey: ['bestSellers'], queryFn: fetchBestSellers })
  const { data: limited = [] } = useQuery({ queryKey: ['limited'], queryFn: fetchLimited })
  const { data: categories = [] } = useQuery({ queryKey: ['categories'], queryFn: fetchCategories })
  const { data: reviews = [] } = useQuery({ queryKey: ['reviews'], queryFn: fetchReviews })

  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[70vh] md:min-h-[85vh] flex items-center overflow-hidden">
        <img
          src={HERO_IMAGE}
          alt="People wearing premium Neewears t-shirts"
          className="absolute inset-0 h-full w-full object-cover"
          loading="eager"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-xl"
          >
            <motion.p variants={slideUp} className="text-primary-foreground text-sm font-semibold uppercase tracking-widest text-white/80 mb-4">
              New Tee Drops 2026
            </motion.p>
            <motion.h1 variants={slideUp} className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-[1.1] tracking-tight">
              Tees That<br />Define You
            </motion.h1>
            <motion.p variants={slideUp} className="mt-4 text-lg text-white/80 max-w-md">
              {brand.description}
            </motion.p>
            <motion.div variants={slideUp} className="mt-8 flex flex-wrap gap-4">
              <Link to="/shop">
                <Button size="lg" className="gap-2">
                  Shop Tees <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link to="/shop?tag=limited">
                <Button size="lg" variant="secondary" className="bg-white/10 text-white border-white/20 hover:bg-white/20">
                  Limited Edition
                </Button>
              </Link>
            </motion.div>
            <motion.div variants={slideUp} className="mt-10 flex flex-wrap gap-6">
              {TRUST_BADGES.slice(0, 3).map((badge) => {
                const Icon = trustIcons[badge.icon]
                return (
                  <div key={badge.label} className="flex items-center gap-2 text-white/90">
                    <Icon className="h-4 w-4" />
                    <span className="text-xs font-medium">{badge.label}</span>
                  </div>
                )
              })}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Shop by Fit & Style" subtitle="Eight t-shirt categories — from oversized streetwear to premium cotton essentials" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {categories.slice(0, 8).map((cat, i) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <Link to={`/category/${cat.slug}`} className="group block">
                  <div className="aspect-[4/5] overflow-hidden rounded-[var(--radius-card)] bg-background relative">
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-4">
                      <h3 className="text-white font-semibold text-sm md:text-base">{cat.name}</h3>
                      <p className="text-white/70 text-xs mt-0.5">{cat.productCount} products</p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <ProductCarousel products={newArrivals} title="New Arrivals" subtitle="Fresh styles just dropped" onQuickView={setQuickView} />
      <ProductCarousel products={trending} title="Trending Now" subtitle="What everyone's wearing" onQuickView={setQuickView} />
      <ProductCarousel products={bestSellers} title="Best Sellers" subtitle="Customer favorites" onQuickView={setQuickView} />

      {/* Limited Collection */}
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-[var(--radius-card)] overflow-hidden min-h-[300px] md:min-h-[400px] flex items-center">
            <img
              src={LIMITED_COLLECTION_IMAGE}
              alt="Limited collection"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-black/50" />
            <div className="relative p-8 md:p-16 max-w-lg">
              <p className="text-white/80 text-sm font-semibold uppercase tracking-wider">Limited Edition</p>
              <h2 className="text-3xl md:text-4xl font-bold text-white mt-2">Limited Edition Tees</h2>
              <p className="text-white/80 mt-3">Exclusive prints and small-batch washes. Once they sell out, they are gone for good.</p>
              <Link to="/shop?tag=limited" className="inline-block mt-6">
                <Button>Shop Limited Tees</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Promo Banners */}
      <section className="py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-4 md:gap-6">
            {promoBanners.map((banner) => (
              <Link key={banner.title} to={banner.href} className="group relative rounded-[var(--radius-card)] overflow-hidden aspect-[16/7]">
                <img src={banner.image} alt={banner.title} className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors" />
                <div className="relative h-full flex flex-col justify-center p-8">
                  <h3 className="text-2xl font-bold text-white">{banner.title}</h3>
                  <p className="text-white/80 mt-1">{banner.subtitle}</p>
                  <span className="text-white text-sm font-medium mt-3 group-hover:underline">Shop Now →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-12 md:py-16 bg-card">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Why Choose Us" subtitle={`The ${brand.name} difference`} />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TRUST_BADGES.map((badge, i) => {
              const Icon = trustIcons[badge.icon]
              return (
                <motion.div
                  key={badge.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="text-center p-6 rounded-[var(--radius-card)] border border-border"
                >
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary mb-4">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-semibold text-text">{badge.label}</h3>
                  <p className="text-sm text-muted mt-1">{badge.sub}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title="What Our Customers Say" subtitle="Real reviews from real people" />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((review, i) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 rounded-[var(--radius-card)] bg-card border border-border"
              >
                <Rating value={review.rating} />
                <p className="text-sm text-text mt-4 leading-relaxed">"{review.text}"</p>
                <div className="flex items-center gap-3 mt-4 pt-4 border-t border-border">
                  <img src={review.avatar} alt={review.name} className="h-10 w-10 rounded-full object-cover" loading="lazy" />
                  <div>
                    <p className="text-sm font-semibold text-text">{review.name}</p>
                    <p className="text-xs text-muted">{review.product}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram */}
      <section className="py-12 md:py-16 bg-card">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Follow @{brand.name.toLowerCase()}" subtitle="Join our community on Instagram" />
          <div className="grid grid-cols-3 md:grid-cols-6 gap-2 md:gap-3">
            {instagramImages.map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="aspect-square overflow-hidden rounded-[var(--radius-image)] group cursor-pointer"
              >
                <img src={img} alt={`Instagram post ${i + 1}`} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" loading="lazy" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-[var(--radius-card)] bg-text p-8 md:p-16 text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-white">Get Tee Updates</h2>
            <p className="text-white/70 mt-2 max-w-md mx-auto">New drops, restocks, and exclusive offers — straight to your inbox.</p>
            <form className="mt-6 flex flex-col sm:flex-row gap-3 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 rounded-[var(--radius-input)] border-0 px-4 py-3 text-sm focus:ring-2 focus:ring-primary"
                aria-label="Email"
              />
              <Button type="submit">Subscribe</Button>
            </form>
          </div>
        </div>
      </section>

      <QuickViewModal product={quickView} isOpen={!!quickView} onClose={() => setQuickView(null)} />
    </>
  )
}
