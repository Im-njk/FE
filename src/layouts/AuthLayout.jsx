import { Outlet, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import brand from '@/config/brand'
import { AUTH_IMAGE } from '@/constants/images'
import { pageTransition } from '@/animations/variants'

export function AuthLayout() {
  return (
    <div className="min-h-screen flex">
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        <img
          src={AUTH_IMAGE}
          alt="Premium t-shirt lifestyle"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="relative z-10 flex flex-col justify-end p-12 bg-gradient-to-t from-black/60 to-transparent w-full">
          <h1 className="text-4xl font-bold text-white">{brand.name}</h1>
          <p className="text-white/80 mt-2 text-lg">{brand.tagline}</p>
        </div>
      </div>
      <div className="flex-1 flex flex-col justify-center px-6 py-12 sm:px-12 lg:px-16">
        <Link to="/" className="text-xl font-extrabold text-text mb-8 lg:hidden">{brand.name}</Link>
        <motion.div {...pageTransition} className="w-full max-w-md mx-auto">
          <Outlet />
        </motion.div>
      </div>
    </div>
  )
}
