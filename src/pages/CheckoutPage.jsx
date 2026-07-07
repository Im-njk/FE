import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { motion } from 'framer-motion'
import { Check, MapPin, Truck, CreditCard, ClipboardCheck } from 'lucide-react'
import { Breadcrumb } from '@/components/ui/Breadcrumb'
import { Button } from '@/components/ui/Button'
import { Input, Select } from '@/components/ui/Input'
import { useCartStore } from '@/store/cartStore'
import { formatPrice } from '@/utils/format'
import { cn } from '@/utils/cn'

const steps = [
  { id: 1, label: 'Address', icon: MapPin },
  { id: 2, label: 'Shipping', icon: Truck },
  { id: 3, label: 'Payment', icon: CreditCard },
  { id: 4, label: 'Review', icon: ClipboardCheck },
]

export default function CheckoutPage() {
  const [step, setStep] = useState(1)
  const [shippingMethod, setShippingMethod] = useState('standard')
  const [paymentMethod, setPaymentMethod] = useState('card')
  const { items, getSubtotal, getShipping, getTotal, discount, clearCart } = useCartStore()
  const navigate = useNavigate()
  const { register, handleSubmit, formState: { errors } } = useForm()

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 text-center">
        <p className="text-muted mb-4">Your cart is empty</p>
        <Link to="/shop"><Button>Continue Shopping</Button></Link>
      </div>
    )
  }

  const onSubmit = () => {
    if (step < 4) {
      setStep(step + 1)
    } else {
      clearCart()
      navigate('/order-success')
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumb items={[{ label: 'Cart', href: '/cart' }, { label: 'Checkout' }]} className="mb-6" />
      <h1 className="text-2xl md:text-3xl font-bold text-text mb-8">Checkout</h1>

      {/* Progress */}
      <div className="flex items-center justify-between mb-10 max-w-2xl">
        {steps.map((s, i) => {
          const Icon = s.icon
          const isActive = step === s.id
          const isDone = step > s.id
          return (
            <div key={s.id} className="flex items-center flex-1">
              <div className="flex flex-col items-center">
                <div className={cn(
                  'flex h-10 w-10 items-center justify-center rounded-full border-2 transition-colors',
                  isDone ? 'bg-primary border-primary text-white' : isActive ? 'border-primary text-primary' : 'border-border text-muted'
                )}>
                  {isDone ? <Check className="h-5 w-5" /> : <Icon className="h-4 w-4" />}
                </div>
                <span className={cn('text-xs mt-2 font-medium', isActive ? 'text-primary' : 'text-muted')}>{s.label}</span>
              </div>
              {i < steps.length - 1 && (
                <div className={cn('flex-1 h-0.5 mx-2', isDone ? 'bg-primary' : 'bg-border')} />
              )}
            </div>
          )
        })}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 p-6 rounded-[var(--radius-card)] bg-card border border-border">
              {step === 1 && (
                <>
                  <h2 className="font-semibold text-lg mb-4">Shipping Address</h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Input label="First Name" {...register('firstName', { required: 'Required' })} error={errors.firstName?.message} />
                    <Input label="Last Name" {...register('lastName', { required: 'Required' })} error={errors.lastName?.message} />
                  </div>
                  <Input label="Email" type="email" {...register('email', { required: 'Required' })} error={errors.email?.message} />
                  <Input label="Phone" {...register('phone', { required: 'Required' })} error={errors.phone?.message} />
                  <Input label="Address" {...register('address', { required: 'Required' })} error={errors.address?.message} />
                  <div className="grid sm:grid-cols-3 gap-4">
                    <Input label="City" {...register('city', { required: 'Required' })} error={errors.city?.message} />
                    <Input label="State" {...register('state', { required: 'Required' })} error={errors.state?.message} />
                    <Input label="PIN Code" {...register('pincode', { required: 'Required' })} error={errors.pincode?.message} />
                  </div>
                </>
              )}

              {step === 2 && (
                <>
                  <h2 className="font-semibold text-lg mb-4">Shipping Method</h2>
                  {[
                    { id: 'standard', label: 'Standard Delivery', time: '3-5 business days', price: getShipping() },
                    { id: 'express', label: 'Express Delivery', time: '1-2 business days', price: 199 },
                  ].map((method) => (
                    <label key={method.id} className={cn(
                      'flex items-center justify-between p-4 rounded-[var(--radius-button)] border cursor-pointer transition-colors',
                      shippingMethod === method.id ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/30'
                    )}>
                      <div className="flex items-center gap-3">
                        <input type="radio" name="shipping" value={method.id} checked={shippingMethod === method.id} onChange={() => setShippingMethod(method.id)} className="accent-primary" />
                        <div>
                          <p className="font-medium text-sm">{method.label}</p>
                          <p className="text-xs text-muted">{method.time}</p>
                        </div>
                      </div>
                      <span className="font-medium text-sm">{method.price === 0 ? 'Free' : formatPrice(method.price)}</span>
                    </label>
                  ))}
                </>
              )}

              {step === 3 && (
                <>
                  <h2 className="font-semibold text-lg mb-4">Payment Method</h2>
                  {[
                    { id: 'card', label: 'Credit / Debit Card' },
                    { id: 'upi', label: 'UPI (Google Pay, PhonePe, Paytm)' },
                    { id: 'cod', label: 'Cash on Delivery' },
                  ].map((method) => (
                    <label key={method.id} className={cn(
                      'flex items-center gap-3 p-4 rounded-[var(--radius-button)] border cursor-pointer transition-colors',
                      paymentMethod === method.id ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/30'
                    )}>
                      <input type="radio" name="payment" value={method.id} checked={paymentMethod === method.id} onChange={() => setPaymentMethod(method.id)} className="accent-primary" />
                      <span className="font-medium text-sm">{method.label}</span>
                    </label>
                  ))}
                  {paymentMethod === 'card' && (
                    <div className="space-y-4 mt-4 pt-4 border-t border-border">
                      <Input label="Card Number" placeholder="1234 5678 9012 3456" />
                      <div className="grid grid-cols-2 gap-4">
                        <Input label="Expiry" placeholder="MM/YY" />
                        <Input label="CVV" placeholder="123" />
                      </div>
                    </div>
                  )}
                </>
              )}

              {step === 4 && (
                <>
                  <h2 className="font-semibold text-lg mb-4">Review Order</h2>
                  <div className="space-y-3">
                    {items.map((item) => (
                      <div key={item.id} className="flex gap-3 text-sm">
                        <img src={item.image} alt="" className="h-14 w-14 rounded-lg object-cover" />
                        <div className="flex-1">
                          <p className="font-medium">{item.name}</p>
                          <p className="text-muted text-xs">{item.color} / {item.size} × {item.quantity}</p>
                        </div>
                        <p className="font-medium">{formatPrice(item.price * item.quantity)}</p>
                      </div>
                    ))}
                  </div>
                </>
              )}

              <div className="flex justify-between pt-4">
                {step > 1 && (
                  <Button type="button" variant="secondary" onClick={() => setStep(step - 1)}>Back</Button>
                )}
                <Button type="submit" className="ml-auto">
                  {step === 4 ? 'Place Order' : 'Continue'}
                </Button>
              </div>
            </form>
          </motion.div>
        </div>

        <div className="p-6 rounded-[var(--radius-card)] bg-card border border-border h-fit sticky top-24">
          <h2 className="font-semibold mb-4">Order Summary</h2>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-muted">Subtotal</span><span>{formatPrice(getSubtotal())}</span></div>
            <div className="flex justify-between"><span className="text-muted">Shipping</span><span>{getShipping() === 0 ? 'Free' : formatPrice(getShipping())}</span></div>
            {discount > 0 && <div className="flex justify-between text-success"><span>Discount</span><span>-{formatPrice(discount)}</span></div>}
            <div className="flex justify-between font-bold pt-2 border-t border-border"><span>Total</span><span>{formatPrice(getTotal())}</span></div>
          </div>
        </div>
      </div>
    </div>
  )
}
