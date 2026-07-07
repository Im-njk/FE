import { Outlet } from 'react-router-dom'
import { motion } from 'framer-motion'
import { AnnouncementBar } from '@/components/layout/AnnouncementBar'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { SearchOverlay } from '@/components/layout/SearchOverlay'
import { pageTransition } from '@/animations/variants'

export function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <AnnouncementBar />
      <Navbar />
      <SearchOverlay />
      <motion.main
        className="flex-1"
        initial={pageTransition.initial}
        animate={pageTransition.animate}
      >
        <Outlet />
      </motion.main>
      <Footer />
    </div>
  )
}
