export const coupons = [
  { code: 'WELCOME10', discount: 10, type: 'percentage', minOrder: 500, description: '10% off on your first order' },
  { code: 'SAVE200', discount: 200, type: 'fixed', minOrder: 1500, description: '₹200 off on orders above ₹1500' },
  { code: 'SUMMER25', discount: 25, type: 'percentage', minOrder: 2000, description: '25% off summer tee styles' },
  { code: 'FREESHIP', discount: 0, type: 'shipping', minOrder: 0, description: 'Free shipping on any order' },
]

export default coupons
