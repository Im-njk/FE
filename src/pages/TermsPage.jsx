import brand from '@/config/brand'

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-text mb-6">Terms of Service</h1>
      <div className="space-y-4 text-muted text-sm leading-relaxed">
        <p>Last updated: January 2026</p>
        <p>By accessing and using the {brand.name} website, you agree to be bound by these Terms of Service for all t-shirt purchases made through our store.</p>
        <h2 className="text-lg font-semibold text-text pt-4">Use of Service</h2>
        <p>You must be at least 18 years old to use our services. You agree to provide accurate information and maintain the security of your account.</p>
        <h2 className="text-lg font-semibold text-text pt-4">Orders & Payment</h2>
        <p>All tee orders are subject to availability. We reserve the right to refuse or cancel orders. Prices are in INR and include applicable taxes unless stated otherwise.</p>
        <h2 className="text-lg font-semibold text-text pt-4">Returns & Refunds</h2>
        <p>We offer a {brand.returnDays}-day return policy on unworn t-shirts with original tags attached. Refunds are processed within 5-7 business days after we receive the returned item.</p>
        <h2 className="text-lg font-semibold text-text pt-4">Intellectual Property</h2>
        <p>All content on this website, including text, images, and logos, is the property of {brand.name} and protected by copyright laws.</p>
      </div>
    </div>
  )
}
