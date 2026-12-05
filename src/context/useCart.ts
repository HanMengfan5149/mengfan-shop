import { useContext } from 'react'
import { CartContext } from './cartStore'

/** Cart state and actions. Must be used inside <CartProvider>. */
export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used inside CartProvider')
  return context
}
