export const orders = [
  {
    id: 'ORD-2026-001',
    date: '2026-03-20',
    status: 'delivered',
    total: 3697,
    items: [
      { productId: '1', name: 'Essential Oversized Tee — Black', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=100&auto=format&fit=crop', size: 'L', color: 'Black', quantity: 2, price: 899 },
      { productId: '15', name: 'Premium Fleece Hoodie — Black', image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=100&auto=format&fit=crop', size: 'M', color: 'Black', quantity: 1, price: 1899 },
    ],
    shipping: { address: '42 Park Street, Mumbai 400001', method: 'Standard', tracking: 'VST1234567890' },
    timeline: [
      { status: 'Order Placed', date: '2026-03-20', time: '10:30 AM', done: true },
      { status: 'Confirmed', date: '2026-03-20', time: '10:45 AM', done: true },
      { status: 'Shipped', date: '2026-03-21', time: '02:00 PM', done: true },
      { status: 'Out for Delivery', date: '2026-03-23', time: '08:00 AM', done: true },
      { status: 'Delivered', date: '2026-03-23', time: '03:30 PM', done: true },
    ],
  },
  {
    id: 'ORD-2026-002',
    date: '2026-03-25',
    status: 'shipped',
    total: 1499,
    items: [
      { productId: '21', name: 'Classic Crew Sweatshirt — Grey', image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=100&auto=format&fit=crop', size: 'XL', color: 'Grey', quantity: 1, price: 1499 },
    ],
    shipping: { address: '15 MG Road, Bangalore 560001', method: 'Express', tracking: 'VST9876543210' },
    timeline: [
      { status: 'Order Placed', date: '2026-03-25', time: '02:15 PM', done: true },
      { status: 'Confirmed', date: '2026-03-25', time: '02:30 PM', done: true },
      { status: 'Shipped', date: '2026-03-26', time: '11:00 AM', done: true },
      { status: 'Out for Delivery', date: '2026-03-28', time: '08:00 AM', done: false },
      { status: 'Delivered', date: '', time: '', done: false },
    ],
  },
  {
    id: 'ORD-2026-003',
    date: '2026-04-01',
    status: 'processing',
    total: 2198,
    items: [
      { productId: '26', name: 'Classic Pique Polo — Navy', image: 'https://images.unsplash.com/photo-1625914586608-14baf57abc05?w=100&auto=format&fit=crop', size: 'M', color: 'Navy', quantity: 1, price: 999 },
      { productId: '35', name: 'Canvas Tote — Natural', image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=100&auto=format&fit=crop', size: 'One Size', color: 'Beige', quantity: 1, price: 699 },
      { productId: '31', name: 'Ceramic Matte Mug — Black', image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca0d?w=100&auto=format&fit=crop', size: 'One Size', color: 'Black', quantity: 1, price: 399 },
    ],
    shipping: { address: '78 Connaught Place, Delhi 110001', method: 'Standard', tracking: '' },
    timeline: [
      { status: 'Order Placed', date: '2026-04-01', time: '09:00 AM', done: true },
      { status: 'Confirmed', date: '2026-04-01', time: '09:15 AM', done: true },
      { status: 'Shipped', date: '', time: '', done: false },
      { status: 'Out for Delivery', date: '', time: '', done: false },
      { status: 'Delivered', date: '', time: '', done: false },
    ],
  },
]

export default orders
