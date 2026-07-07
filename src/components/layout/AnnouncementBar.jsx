import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { X } from 'lucide-react'

const messages = [
  'Free shipping on tee orders above ₹999',
  'New Graphic Tees — Shop Now',
  'Use code WELCOME10 for 10% off your first order',
  '30-day hassle-free returns on all tees',
]

export function AnnouncementBar() {
  const [index, setIndex] = useState(0)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const timer = setInterval(() => setIndex((i) => (i + 1) % messages.length), 4000)
    return () => clearInterval(timer)
  }, [])

  if (!visible) return null

  return (
    <div className="relative bg-text text-white text-center text-xs sm:text-sm py-2.5 px-8">
      <motion.p
        key={index}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        className="font-medium"
      >
        {messages[index]}
      </motion.p>
      <button
        onClick={() => setVisible(false)}
        className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:bg-white/10 rounded transition-colors"
        aria-label="Dismiss announcement"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  )
}
