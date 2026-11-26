import { create } from 'zustand'
import { BRANCHES } from '../data/branches'

export const useOrderStore = create((set) => ({
  diningMode: 'delivery',
  selectedBranchId: BRANCHES[0].id,

  setDiningMode: (mode) => set({ diningMode: mode }),
  setSelectedBranch: (branchId) => set({ selectedBranchId: branchId }),
}))