import { Link } from 'react-router-dom'
import { FaInstagram, FaTwitter, FaFacebook, FaYoutube } from 'react-icons/fa'
import brand from '@/config/brand'
import { PAYMENT_METHODS } from '@/constants/navigation'
import { Button } from '@/components/ui/Button'

const footerLinks = {
  shop: [
    { label: 'All T-Shirts', href: '/shop' },
    { label: 'Oversized Tees', href: '/category/oversized-t-shirts' },
    { label: 'Graphic Tees', href: '/category/graphic-t-shirts' },
    { label: 'Premium Cotton', href: '/category/premium-cotton-t-shirts' },
  ],
  support: [
    { label: 'Contact Us', href: '/contact' },
    { label: 'FAQ', href: '/faq' },
    { label: 'Shipping Info', href: '/faq' },
    { label: 'Returns', href: '/faq' },
  ],
  company: [
    { label: 'About Us', href: '/about' },
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
  ],
}

const socialIcons = [
  { icon: FaInstagram, href: brand.social.instagram, label: 'Instagram' },
  { icon: FaTwitter, href: brand.social.twitter, label: 'Twitter' },
  { icon: FaFacebook, href: brand.social.facebook, label: 'Facebook' },
  { icon: FaYoutube, href: brand.social.youtube, label: 'YouTube' },
]

export function Footer() {
  return (
    <footer className="bg-card border-t border-border mt-auto">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <Link to="/" className="text-xl font-extrabold text-text">{brand.name}</Link>
            <p className="mt-3 text-sm text-muted leading-relaxed">Premium t-shirts for every style. {brand.tagline}</p>
            <div className="flex gap-3 mt-4">
              {socialIcons.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-border hover:bg-background hover:border-primary/30 transition-colors"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-text mb-4">Shop</h4>
            <ul className="space-y-2.5">
              {footerLinks.shop.map((l) => (
                <li key={l.label}>
                  <Link to={l.href} className="text-sm text-muted hover:text-primary transition-colors">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-text mb-4">Support</h4>
            <ul className="space-y-2.5">
              {footerLinks.support.map((l) => (
                <li key={l.label}>
                  <Link to={l.href} className="text-sm text-muted hover:text-primary transition-colors">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-text mb-4">Company</h4>
            <ul className="space-y-2.5">
              {footerLinks.company.map((l) => (
                <li key={l.label}>
                  <Link to={l.href} className="text-sm text-muted hover:text-primary transition-colors">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <h4 className="text-sm font-semibold text-text mb-4">Newsletter</h4>
            <p className="text-sm text-muted mb-3">Get 10% off your first tee order.</p>
            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 rounded-[var(--radius-input)] border border-border bg-background px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                aria-label="Email for newsletter"
              />
              <Button size="sm" type="submit">Join</Button>
            </form>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {PAYMENT_METHODS.map((method) => (
              <span
                key={method}
                className="px-2.5 py-1 rounded border border-border text-[10px] font-semibold text-muted uppercase tracking-wide"
              >
                {method}
              </span>
            ))}
          </div>
          <p className="text-xs text-muted">
            © {new Date().getFullYear()} {brand.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
