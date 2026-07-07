import { useForm } from 'react-hook-form'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { useAuthStore } from '@/store/authStore'
import { useToast } from '@/contexts/ToastContext'

export default function ProfilePage() {
  const user = useAuthStore((s) => s.user)
  const updateProfile = useAuthStore((s) => s.updateProfile)
  const { addToast } = useToast()
  const { register, handleSubmit } = useForm({
    defaultValues: {
      name: user?.name || 'John Doe',
      email: user?.email || 'john@example.com',
      phone: user?.phone || '+91 98765 43210',
    },
  })

  const onSubmit = (data) => {
    updateProfile(data)
    addToast('Profile updated')
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="max-w-lg space-y-4">
      <Input label="Full Name" {...register('name')} />
      <Input label="Email" type="email" {...register('email')} />
      <Input label="Phone" {...register('phone')} />
      <Button type="submit">Save Changes</Button>
    </form>
  )
}
