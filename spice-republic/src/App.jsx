import { Route, Routes } from 'react-router'
import { MotionConfig } from 'motion/react'
import WelcomePage from './pages/WelcomePage'
import AuthPage from './pages/AuthPage'
import HomePage from './pages/HomePage'
import CheckoutPage from './pages/CheckoutPage'
import CartDrawer from './components/cart/CartDrawer'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Routes>
        <Route path="/" element={<WelcomePage />} />
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
      </Routes>
      <CartDrawer />
    </MotionConfig>
  )
}