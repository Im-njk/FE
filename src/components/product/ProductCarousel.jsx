import { Carousel, SwiperSlide } from '@/components/ui/Carousel'
import { ProductCard } from './ProductCard'
import { SectionHeading } from '@/components/ui/SectionHeading'

export function ProductCarousel({ products, title, subtitle, onQuickView }) {
  if (!products?.length) return null

  return (
    <section className="py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {title && <SectionHeading title={title} subtitle={subtitle} align="left" />}
        <Carousel
          slidesPerView={2}
          spaceBetween={16}
          navigation
          breakpoints={{
            640: { slidesPerView: 2 },
            768: { slidesPerView: 3 },
            1024: { slidesPerView: 4 },
          }}
        >
          {products.map((product) => (
            <SwiperSlide key={product.id}>
              <ProductCard product={product} onQuickView={onQuickView} />
            </SwiperSlide>
          ))}
        </Carousel>
      </div>
    </section>
  )
}
