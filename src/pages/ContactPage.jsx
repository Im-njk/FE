import { useForm } from 'react-hook-form'
import brand from '@/config/brand'
import { Input, Textarea } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { useToast } from '@/contexts/ToastContext'
import { Mail, Phone, MapPin } from 'lucide-react'

export default function ContactPage() {
  const { addToast } = useToast()
  const { register, handleSubmit, reset } = useForm()

  const onSubmit = () => {
    addToast('Message sent! We\'ll get back to you soon.')
    reset()
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-text">Get in Touch</h1>
        <p className="text-muted mt-2">We'd love to hear from you</p>
      </div>

      <div className="grid md:grid-cols-2 gap-12">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 p-6 rounded-[var(--radius-card)] bg-card border border-border">
          <Input label="Name" {...register('name', { required: true })} />
          <Input label="Email" type="email" {...register('email', { required: true })} />
          <Input label="Subject" {...register('subject', { required: true })} />
          <Textarea label="Message" rows={5} {...register('message', { required: true })} />
          <Button type="submit" className="w-full">Send Message</Button>
        </form>

        <div className="space-y-8">
          <div className="flex gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary shrink-0">
              <Mail className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-semibold text-text">Email</h3>
              <p className="text-muted text-sm mt-1">{brand.email}</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary shrink-0">
              <Phone className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-semibold text-text">Phone</h3>
              <p className="text-muted text-sm mt-1">{brand.phone}</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary shrink-0">
              <MapPin className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-semibold text-text">Address</h3>
              <p className="text-muted text-sm mt-1">{brand.address}</p>
            </div>
          </div>
          <img src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=600&auto=format&fit=crop" alt="Contact" className="rounded-[var(--radius-card)] w-full" loading="lazy" />
        </div>
      </div>
    </div>
  )
}
