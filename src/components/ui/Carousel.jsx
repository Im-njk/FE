import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Autoplay } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import { cn } from '@/utils/cn'

export function Carousel({
  children,
  slidesPerView = 1,
  spaceBetween = 16,
  autoplay = false,
  navigation = true,
  pagination = false,
  breakpoints,
  className,
}) {
  return (
    <Swiper
      modules={[Navigation, Pagination, Autoplay]}
      slidesPerView={slidesPerView}
      spaceBetween={spaceBetween}
      navigation={navigation}
      pagination={pagination ? { clickable: true } : false}
      autoplay={autoplay ? { delay: 4000, disableOnInteraction: false } : false}
      breakpoints={breakpoints}
      className={cn('!pb-10', className)}
    >
      {children}
    </Swiper>
  )
}

export { SwiperSlide }
