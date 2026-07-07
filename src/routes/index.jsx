import { lazy, Suspense } from 'react'
import { createBrowserRouter } from 'react-router-dom'
import { MainLayout } from '@/layouts/MainLayout'
import { AuthLayout } from '@/layouts/AuthLayout'
import { AccountLayout } from '@/layouts/AccountLayout'
import { Spinner } from '@/components/ui/Spinner'

const HomePage = lazy(() => import('@/pages/HomePage'))
const ShopPage = lazy(() => import('@/pages/shop/ShopPage'))
const CategoryPage = lazy(() => import('@/pages/shop/CategoryPage'))
const ProductPage = lazy(() => import('@/pages/shop/ProductPage'))
const SearchPage = lazy(() => import('@/pages/SearchPage'))
const WishlistPage = lazy(() => import('@/pages/WishlistPage'))
const CartPage = lazy(() => import('@/pages/CartPage'))
const CheckoutPage = lazy(() => import('@/pages/CheckoutPage'))
const OrderSuccessPage = lazy(() => import('@/pages/OrderSuccessPage'))
const AboutPage = lazy(() => import('@/pages/AboutPage'))
const ContactPage = lazy(() => import('@/pages/ContactPage'))
const FAQPage = lazy(() => import('@/pages/FAQPage'))
const PrivacyPage = lazy(() => import('@/pages/PrivacyPage'))
const TermsPage = lazy(() => import('@/pages/TermsPage'))
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'))

const LoginPage = lazy(() => import('@/pages/auth/LoginPage'))
const RegisterPage = lazy(() => import('@/pages/auth/RegisterPage'))
const ForgotPasswordPage = lazy(() => import('@/pages/auth/ForgotPasswordPage'))

const ProfilePage = lazy(() => import('@/pages/account/ProfilePage'))
const OrdersPage = lazy(() => import('@/pages/account/OrdersPage'))
const OrderTrackingPage = lazy(() => import('@/pages/account/OrderTrackingPage'))
const AddressesPage = lazy(() => import('@/pages/account/AddressesPage'))
const CouponsPage = lazy(() => import('@/pages/account/CouponsPage'))
const NotificationsPage = lazy(() => import('@/pages/account/NotificationsPage'))
const SettingsPage = lazy(() => import('@/pages/account/SettingsPage'))

function PageLoader() {
  return (
    <div className="flex items-center justify-center min-h-[50vh]">
      <Spinner size="lg" />
    </div>
  )
}

function SuspenseWrap(Component) {
  return (
    <Suspense fallback={<PageLoader />}>
      <Component />
    </Suspense>
  )
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: SuspenseWrap(HomePage) },
      { path: 'shop', element: SuspenseWrap(ShopPage) },
      { path: 'category/:slug', element: SuspenseWrap(CategoryPage) },
      { path: 'product/:slug', element: SuspenseWrap(ProductPage) },
      { path: 'search', element: SuspenseWrap(SearchPage) },
      { path: 'wishlist', element: SuspenseWrap(WishlistPage) },
      { path: 'cart', element: SuspenseWrap(CartPage) },
      { path: 'checkout', element: SuspenseWrap(CheckoutPage) },
      { path: 'order-success', element: SuspenseWrap(OrderSuccessPage) },
      { path: 'about', element: SuspenseWrap(AboutPage) },
      { path: 'contact', element: SuspenseWrap(ContactPage) },
      { path: 'faq', element: SuspenseWrap(FAQPage) },
      { path: 'privacy', element: SuspenseWrap(PrivacyPage) },
      { path: 'terms', element: SuspenseWrap(TermsPage) },
      {
        path: 'account',
        element: <AccountLayout title="My Account" breadcrumbs={[{ label: 'Account' }]} />,
        children: [
          { index: true, element: SuspenseWrap(ProfilePage) },
          { path: 'addresses', element: SuspenseWrap(AddressesPage) },
          { path: 'coupons', element: SuspenseWrap(CouponsPage) },
          { path: 'notifications', element: SuspenseWrap(NotificationsPage) },
          { path: 'settings', element: SuspenseWrap(SettingsPage) },
        ],
      },
      {
        path: 'orders',
        element: <AccountLayout title="My Orders" breadcrumbs={[{ label: 'Orders' }]} />,
        children: [
          { index: true, element: SuspenseWrap(OrdersPage) },
        ],
      },
      { path: 'orders/:id', element: SuspenseWrap(OrderTrackingPage) },
      { path: '*', element: SuspenseWrap(NotFoundPage) },
    ],
  },
  {
    element: <AuthLayout />,
    children: [
      { path: 'login', element: SuspenseWrap(LoginPage) },
      { path: 'register', element: SuspenseWrap(RegisterPage) },
      { path: 'forgot-password', element: SuspenseWrap(ForgotPasswordPage) },
    ],
  },
])
