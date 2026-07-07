import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { useToast } from '@/contexts/ToastContext'

export default function ForgotPasswordPage() {
  const [step, setStep] = useState('email')
  const { addToast } = useToast()
  const { register, handleSubmit, formState: { errors } } = useForm()

  const onSubmitEmail = () => {
    setStep('otp')
    addToast('OTP sent to your email')
  }

  const onSubmitOtp = () => {
    setStep('reset')
    addToast('OTP verified')
  }

  const onSubmitReset = () => {
    addToast('Password reset successfully')
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-text">
        {step === 'email' && 'Forgot password?'}
        {step === 'otp' && 'Enter OTP'}
        {step === 'reset' && 'Reset password'}
      </h2>
      <p className="text-muted text-sm mt-1 mb-6">
        {step === 'email' && "We'll send you a verification code"}
        {step === 'otp' && 'Enter the 6-digit code sent to your email'}
        {step === 'reset' && 'Choose a new password'}
      </p>

      {step === 'email' && (
        <form onSubmit={handleSubmit(onSubmitEmail)} className="space-y-4">
          <Input label="Email" type="email" {...register('email', { required: 'Email is required' })} error={errors.email?.message} />
          <Button type="submit" className="w-full">Send OTP</Button>
        </form>
      )}

      {step === 'otp' && (
        <form onSubmit={handleSubmit(onSubmitOtp)} className="space-y-4">
          <div className="flex gap-2 justify-center">
            {[...Array(6)].map((_, i) => (
              <input key={i} maxLength={1} className="w-12 h-12 text-center text-lg font-bold rounded-[var(--radius-input)] border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20" />
            ))}
          </div>
          <Button type="submit" className="w-full">Verify OTP</Button>
          <button type="button" className="w-full text-sm text-primary hover:underline">Resend code</button>
        </form>
      )}

      {step === 'reset' && (
        <form onSubmit={handleSubmit(onSubmitReset)} className="space-y-4">
          <Input label="New Password" type="password" {...register('password', { required: 'Required', minLength: { value: 8, message: 'Min 8 characters' } })} error={errors.password?.message} />
          <Input label="Confirm Password" type="password" {...register('confirm', { required: 'Required' })} error={errors.confirm?.message} />
          <Button type="submit" className="w-full">Reset Password</Button>
        </form>
      )}

      <p className="text-center text-sm text-muted mt-6">
        <Link to="/login" className="text-primary font-medium hover:underline">Back to sign in</Link>
      </p>
    </div>
  )
}
