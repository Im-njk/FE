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
                {brand.name} was born from a simple belief: everyone deserves access to premium fashion without the premium price tag. We combine Scandinavian minimalism with streetwear edge to create essentials that feel luxurious yet remain accessible.
              </p>
              <p className="text-muted mt-4 leading-relaxed">
                From our carefully sourced fabrics to our sustainable packaging, every detail is intentional. We're not just selling clothes — we're building a community of style-conscious individuals who value quality, authenticity, and self-expression.
              </p>
            </motion.div>
            <motion.div variants={slideUp}>
              <img src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&auto=format&fit=crop" alt="Our team" className="rounded-[var(--radius-card)] shadow-card" loading="lazy" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-card">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Our Values" />
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'Quality First', desc: 'Premium materials and craftsmanship in every piece we create.' },
              { title: 'Sustainability', desc: 'Eco-friendly packaging and responsible sourcing practices.' },
              { title: 'Accessibility', desc: 'Luxury aesthetics at prices that don\'t break the bank.' },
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
