import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import brand from '@/config/brand'

export default function OrderSuccessPage() {
  return (
    <div className="mx-auto max-w-lg px-4 py-16 text-center">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', damping: 15, stiffness: 200 }}
        className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-success/10 text-success mb-6"
      >
        <CheckCircle className="h-10 w-10" />
      </motion.div>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
        <h1 className="text-2xl md:text-3xl font-bold text-text">Order Placed!</h1>
        <p className="text-muted mt-3">
          Thank you for shopping with {brand.name}. Your order has been confirmed and will be shipped soon.
        </p>
        <p className="text-sm text-muted mt-2">Order ID: ORD-{Date.now().toString().slice(-8)}</p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center mt-8">
          <Link to="/orders"><Button>View Orders</Button></Link>
          <Link to="/shop"><Button variant="secondary">Continue Shopping</Button></Link>
        </div>
      </motion.div>
    </div>
  )
}
