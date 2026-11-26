import { create } from 'zustand'

function formatNameFromIdentifier(identifier) {
  if (!identifier || !identifier.includes('@')) {
    return 'Valued Guest'
  }
  const rawName = identifier.split('@')[0].replace(/[._-]+/g, ' ').trim()
  if (!rawName) return 'Valued Guest'

  return rawName
    .split(' ')
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}

export const useAuthStore = create((set) => ({
  user: null,
  isAuthenticated: false,
  rememberMe: true,
  hasCompletedPersonalisation: false,
  demoPoints: 500,
  preferences: {
    deliveryLocation: '',
    favouriteCategories: [],
    budgetRange: '',
  },

  registerAccount: ({ fullName, email, phone }) =>
    set({
      user: {
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
      },
      isAuthenticated: true,
    }),

  loginAccount: ({ identifier, rememberMe }) =>
    set((state) => ({
      user: state.user || {
        fullName: formatNameFromIdentifier(identifier),
        email: identifier.includes('@') ? identifier.trim() : '',
        phone: identifier.includes('@') ? '' : identifier.trim(),
      },
      isAuthenticated: true,
      rememberMe,
    })),

  savePreferences: (prefs) =>
    set({
      hasCompletedPersonalisation: true,
      preferences: {
        deliveryLocation: prefs.deliveryLocation || '',
        favouriteCategories: prefs.favouriteCategories || [],
        budgetRange: prefs.budgetRange || '',
      },
    }),

  skipPersonalisation: () =>
    set({
      hasCompletedPersonalisation: false,
    }),

  redeemPoints: (cost) =>
    set((state) => ({
      demoPoints: Math.max(0, state.demoPoints - cost),
    })),

  earnDemoPoints: (points) =>
    set((state) => ({
      demoPoints: state.demoPoints + points,
    })),

  logout: () =>
    set({
      user: null,
      isAuthenticated: false,
      hasCompletedPersonalisation: false,
      demoPoints: 500,
      preferences: {
        deliveryLocation: '',
        favouriteCategories: [],
        budgetRange: '',
      },
    }),
}))