import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { CartItem, Product } from "@/types"

interface CartState {
  restaurantId: number | null
  items: CartItem[]
  addItem: (product: Product, restaurantId: number) => void
  removeItem: (productId: number) => void
  updateQuantity: (productId: number, quantity: number) => void
  clearCart: () => void
  itemCount: () => number
  subtotal: () => number
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      restaurantId: null,
      items: [],

      addItem: (product, restaurantId) => {
        const { restaurantId: currentRestaurantId, items } = get()

        // Si es otro restaurante, limpiar el carrito antes
        if (currentRestaurantId !== null && currentRestaurantId !== restaurantId) {
          set({ restaurantId, items: [{ product, quantity: 1 }] })
          return
        }

        const existing = items.find((i) => i.product.id === product.id)
        if (existing) {
          set({
            items: items.map((i) =>
              i.product.id === product.id
                ? { ...i, quantity: i.quantity + 1 }
                : i
            ),
          })
        } else {
          set({ restaurantId, items: [...items, { product, quantity: 1 }] })
        }
      },

      removeItem: (productId) =>
        set((state) => ({
          items: state.items.filter((i) => i.product.id !== productId),
          restaurantId: state.items.length <= 1 ? null : state.restaurantId,
        })),

      updateQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(productId)
          return
        }
        set((state) => ({
          items: state.items.map((i) =>
            i.product.id === productId ? { ...i, quantity } : i
          ),
        }))
      },

      clearCart: () => set({ restaurantId: null, items: [] }),

      itemCount: () => get().items.reduce((sum, i) => sum + i.quantity, 0),

      subtotal: () =>
        get().items.reduce((sum, i) => sum + i.product.price * i.quantity, 0),
    }),
    {
      name: "rukapp-cart",
    }
  )
)
