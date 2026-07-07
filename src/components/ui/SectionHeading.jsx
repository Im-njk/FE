import { motion } from 'framer-motion'
import { cn } from '@/utils/cn'

export function SectionHeading({ title, subtitle, align = 'center', className }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={cn(
        'mb-8 md:mb-12',
        align === 'center' && 'text-center',
        align === 'left' && 'text-left',
        className
      )}
    >
      <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-text tracking-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-2 text-muted text-sm md:text-base max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}
