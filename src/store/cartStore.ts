import { create } from "zustand"; // Zustand's store maker
import type { CartState } from "@/types"; // The shape we promised to follow

export const useCartStore = create<CartState>()((set) => ({ // "set" is how the store changes itself
  items: [], // The cart starts empty

  addItem: (product, quantity = 1) => // If no number is given, add 1
    set((state) => {
      const existing = state.items.find((item) => item.product.id === product.id); // Already in the cart?
      if (!existing) { // No: add a new line at the end
        return { items: [...state.items, { product, quantity: Math.min(quantity, product.stock) }] };
      }
      return { // Yes: make a new list where only this line changes
        items: state.items.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: Math.min(item.quantity + quantity, product.stock) } // Never more than we have
            : item // Other lines stay the same
        ),
      };
    }),

  removeItem: (productId) =>
    set((state) => ({ items: state.items.filter((item) => item.product.id !== productId) })), // Keep all but this one

  updateQuantity: (productId, quantity) =>
    set((state) => ({
      items: state.items
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: Math.min(quantity, item.product.stock) } // Set the new number, up to the stock
            : item
        )
        .filter((item) => item.quantity > 0), // Down to 0? The line disappears
    })),

  clearCart: () => set({ items: [] }), // Back to empty
}));