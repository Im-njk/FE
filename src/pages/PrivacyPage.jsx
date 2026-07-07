import brand from '@/config/brand'

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12 prose prose-sm">
      <h1 className="text-3xl font-bold text-text mb-6">Privacy Policy</h1>
      <div className="space-y-4 text-muted text-sm leading-relaxed">
        <p>Last updated: January 2026</p>
        <p>{brand.name} ("we", "our", "us") is committed to protecting your privacy. This policy explains how we collect, use, and safeguard your personal information when you shop for t-shirts on our store.</p>
        <h2 className="text-lg font-semibold text-text pt-4">Information We Collect</h2>
        <p>We collect information you provide directly, such as name, email, shipping address, and payment details when you make a purchase or create an account.</p>
        <h2 className="text-lg font-semibold text-text pt-4">How We Use Your Information</h2>
        <p>We use your information to process orders, communicate with you, improve our services, and send promotional materials (with your consent).</p>
        <h2 className="text-lg font-semibold text-text pt-4">Data Security</h2>
        <p>We implement industry-standard security measures to protect your personal information. All payment transactions are encrypted.</p>
        <h2 className="text-lg font-semibold text-text pt-4">Contact Us</h2>
        <p>For privacy-related inquiries, contact us at {brand.email}.</p>
      </div>
    </div>
  )
}
