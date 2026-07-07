import { Accordion } from '@/components/ui/Accordion'
import { FAQ_ITEMS } from '@/constants/navigation'

export default function FAQPage() {
  const items = FAQ_ITEMS.map((item, i) => ({
    id: `faq-${i}`,
    title: item.q,
    content: item.a,
  }))

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-text">Frequently Asked Questions</h1>
        <p className="text-muted mt-2">Find answers to common questions</p>
      </div>
      <Accordion items={items} />
    </div>
  )
}
