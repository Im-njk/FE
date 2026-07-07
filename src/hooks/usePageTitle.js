import { useEffect } from 'react'
import brand from '@/config/brand'

export function usePageTitle(title) {
  useEffect(() => {
    const prev = document.title
    document.title = title ? `${title} | ${brand.name}` : `${brand.name} — Premium T-Shirts`
    return () => { document.title = prev }
  }, [title])
}
