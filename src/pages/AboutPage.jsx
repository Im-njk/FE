import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import brand from '@/config/brand'
import { ABOUT_HERO_IMAGE } from '@/constants/images'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { slideUp, staggerContainer } from '@/animations/variants'

export default function AboutPage() {
  return (
    <div>
      <section className="relative h-64 md:h-80 overflow-hidden">
        <img src={ABOUT_HERO_IMAGE} alt="About us" className="absolute inset-0 h-full w-full object-cover" loading="eager" />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative h-full flex items-center justify-center">
          <h1 className="text-3xl md:text-5xl font-bold text-white">About {brand.name}</h1>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div variants={slideUp}>
              <h2 className="text-3xl font-bold text-text">Our Story</h2>
              <p className="text-muted mt-4 leading-relaxed">
                {brand.name} was born from a simple belief: everyone deserves a great t-shirt without paying a premium price. We obsess over fabric weight, fit, and wash — from 180 GSM everyday crews to 260 GSM oversized drops.
              </p>
              <p className="text-muted mt-4 leading-relaxed">
                Every tee is pre-shrunk, quality tested, and designed in-house. We are not a general fashion store — we do one thing and we do it exceptionally well: premium t-shirts at honest prices.
              </p>
            </motion.div>
            <motion.div variants={slideUp}>
              <img src="https://images.pexels.com/photos/7671166/pexels-photo-7671166.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop" alt="Neewears t-shirt collection" className="rounded-[var(--radius-card)] shadow-card" loading="lazy" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-card">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Our Values" />
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'Fabric First', desc: '180–260 GSM cotton, Pima, and Supima — we never compromise on what touches your skin.' },
              { title: 'Fit Obsessed', desc: 'Oversized, regular, slim — every fit is pattern-tested and graded across XS–XXL.' },
              { title: 'Honest Pricing', desc: 'Premium tee quality without the markup. Luxury feel, everyday prices.' },
            ].map((v) => (
              <div key={v.title} className="text-center p-6">
                <h3 className="font-semibold text-lg text-text">{v.title}</h3>
                <p className="text-muted text-sm mt-2">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
