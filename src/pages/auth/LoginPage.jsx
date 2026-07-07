import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { Eye, EyeOff } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { useAuthStore } from '@/store/authStore'
import { useToast } from '@/contexts/ToastContext'

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false)
  const login = useAuthStore((s) => s.login)
  const { addToast } = useToast()
  const navigate = useNavigate()
  const { register, handleSubmit, formState: { errors } } = useForm()

  const onSubmit = (data) => {
    login({ name: data.email.split('@')[0], email: data.email })
    addToast('Welcome back!')
    navigate('/account')
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-text">Welcome back</h2>
      <p className="text-muted text-sm mt-1 mb-6">Sign in to your account</p>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input label="Email" type="email" {...register('email', { required: 'Email is required' })} error={errors.email?.message} />
        <div className="relative">
          <Input label="Password" type={showPassword ? 'text' : 'password'} {...register('password', { required: 'Password is required' })} error={errors.password?.message} />
          <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-[34px] text-muted" aria-label="Toggle password">
            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>
        <div className="flex justify-end">
          <Link to="/forgot-password" className="text-sm text-primary hover:underline">Forgot password?</Link>
        </div>
        <Button type="submit" className="w-full">Sign In</Button>
      </form>

      <div className="relative my-6">
        <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-border" /></div>
        <div className="relative flex justify-center text-xs"><span className="bg-background px-2 text-muted">or continue with</span></div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Button variant="secondary" type="button">Google</Button>
        <Button variant="secondary" type="button">Apple</Button>
      </div>

      <p className="text-center text-sm text-muted mt-6">
        Don't have an account? <Link to="/register" className="text-primary font-medium hover:underline">Sign up</Link>
      </p>
    </div>
  )
}
