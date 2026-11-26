import { create } from 'zustand'
import { BRANCHES } from '../data/branches'

export const useOrderStore = create((set) => ({
  diningMode: 'delivery',
  selectedBranchId: BRANCHES[0].id,
  selectedCategoryId: 'flame-grilled',
  orders: [],
  latestOrder: null,

  setDiningMode: (mode) => set({ diningMode: mode }),
  setSelectedBranch: (branchId) => set({ selectedBranchId: branchId }),
  setSelectedCategory: (categoryId) => set({ selectedCategoryId: categoryId }),

  placeOrder: (order) =>
    set((state) => ({
      orders: [order, ...state.orders],
      latestOrder: order,
    })),

  updateOrderStatus: (orderId, nextStatus) =>
    set((state) => ({
      orders: state.orders.map((order) =>
        order.id === orderId ? { ...order, status: nextStatus } : order
      ),
      latestOrder:
        state.latestOrder?.id === orderId
          ? { ...state.latestOrder, status: nextStatus }
          : state.latestOrder,
    })),
}))