import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { Customer, RestaurantOwner } from "@/types"

interface AuthState {
  customerToken: string | null
  customer: Customer | null
  ownerToken: string | null
  owner: RestaurantOwner | null

  setCustomerSession: (token: string, customer: Customer) => void
  setOwnerSession: (token: string, owner: RestaurantOwner) => void
  clearCustomerSession: () => void
  clearOwnerSession: () => void

  isCustomerLoggedIn: () => boolean
  isOwnerLoggedIn: () => boolean
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      customerToken: null,
      customer: null,
      ownerToken: null,
      owner: null,

      setCustomerSession: (token, customer) => {
        localStorage.setItem("rukapp_token", token)
        set({ customerToken: token, customer })
      },

      setOwnerSession: (token, owner) => {
        localStorage.setItem("rukapp_owner_token", token)
        set({ ownerToken: token, owner })
      },

      clearCustomerSession: () => {
        localStorage.removeItem("rukapp_token")
        set({ customerToken: null, customer: null })
      },

      clearOwnerSession: () => {
        localStorage.removeItem("rukapp_owner_token")
        set({ ownerToken: null, owner: null })
      },

      isCustomerLoggedIn: () => !!get().customerToken,
      isOwnerLoggedIn: () => !!get().ownerToken,
    }),
    {
      name: "rukapp-auth",
      partialize: (state) => ({
        customerToken: state.customerToken,
        customer: state.customer,
        ownerToken: state.ownerToken,
        owner: state.owner,
      }),
    }
  )
)
