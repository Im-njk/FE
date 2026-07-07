import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/Button'

export default function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 text-center">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <p className="text-8xl font-extrabold text-primary/20">404</p>
        <h1 className="text-2xl md:text-3xl font-bold text-text mt-4">Page not found</h1>
        <p className="text-muted mt-2 max-w-md">The page you're looking for doesn't exist or has been moved.</p>
        <Link to="/" className="inline-block mt-8">
          <Button>Back to Home</Button>
        </Link>
      </motion.div>
    </div>
  )
}
