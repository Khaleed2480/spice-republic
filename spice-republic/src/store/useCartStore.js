import { create } from 'zustand'

export const useCartStore = create((set) => ({
  items: [],
  appliedPromoCode: '',
  isCartOpen: false,

  openCart: () => set({ isCartOpen: true }),
  closeCart: () => set({ isCartOpen: false }),

  addItem: (meal, quantity = 1) =>
    set((state) => {
      const existing = state.items.find((item) => item.id === meal.id)
      if (existing) {
        return {
          items: state.items.map((item) =>
            item.id === meal.id
              ? { ...item, quantity: item.quantity + quantity }
              : item
          ),
        }
      }
      return {
        items: [...state.items, { ...meal, quantity }],
      }
    }),

  updateQuantity: (mealId, quantity) =>
    set((state) => ({
      items:
        quantity <= 0
          ? state.items.filter((item) => item.id !== mealId)
          : state.items.map((item) =>
              item.id === mealId ? { ...item, quantity } : item
            ),
    })),

  removeItem: (mealId) =>
    set((state) => ({
      items: state.items.filter((item) => item.id !== mealId),
    })),

  applyPromoCode: (code) =>
    set({ appliedPromoCode: (code || '').trim().toUpperCase() }),

  clearPromoCode: () => set({ appliedPromoCode: '' }),
  clearCart: () => set({ items: [], appliedPromoCode: '' }),
}))