import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { Eye, EyeOff } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { useAuthStore } from '@/store/authStore'
import { useToast } from '@/contexts/ToastContext'

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false)
  const login = useAuthStore((s) => s.login)
  const { addToast } = useToast()
  const navigate = useNavigate()
  const { register, handleSubmit, formState: { errors } } = useForm()

  const onSubmit = (data) => {
    login({ name: data.name, email: data.email })
    addToast('Account created successfully!')
    navigate('/account')
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-text">Create account</h2>
      <p className="text-muted text-sm mt-1 mb-6">Join us for exclusive offers</p>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input label="Full Name" {...register('name', { required: 'Name is required' })} error={errors.name?.message} />
        <Input label="Email" type="email" {...register('email', { required: 'Email is required' })} error={errors.email?.message} />
        <div className="relative">
          <Input label="Password" type={showPassword ? 'text' : 'password'} {...register('password', { required: 'Password is required', minLength: { value: 8, message: 'Min 8 characters' } })} error={errors.password?.message} />
          <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-[34px] text-muted" aria-label="Toggle password">
            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>
        <Button type="submit" className="w-full">Create Account</Button>
      </form>

      <div className="grid grid-cols-2 gap-3 mt-6">
        <Button variant="secondary" type="button">Google</Button>
        <Button variant="secondary" type="button">Apple</Button>
      </div>

      <p className="text-center text-sm text-muted mt-6">
        Already have an account? <Link to="/login" className="text-primary font-medium hover:underline">Sign in</Link>
      </p>
    </div>
  )
}
