import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface CartItem {
  variantId: string;
  productId: string;
  title: string;
  material: string;
  size: string;
  price: number;
  image: string;
  quantity: number;
}

interface CartStore {
  items: CartItem[];
  isOpen: boolean;
  lastAddedTitle: string | null;
  openCart: () => void;
  closeCart: () => void;
  clearToast: () => void;
  addItem: (item: Omit<CartItem, "quantity">, openDrawerImmediately?: boolean) => void;
  removeItem: (variantId: string) => void;
  updateQuantity: (variantId: string, quantity: number) => void;
  clearCart: () => void;
  getTotalItems: () => number;
  getSubtotal: () => number;
}

export const useCart = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      lastAddedTitle: null,

      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      clearToast: () => set({ lastAddedTitle: null }),

      addItem: (newItem, openDrawerImmediately = true) => {
        const currentItems = get().items;
        const safeVariantId = newItem.variantId || `var-${newItem.productId}`;
        const existingItem = currentItems.find(
          (item) => item.variantId === safeVariantId
        );

        if (existingItem) {
          set({
            items: currentItems.map((item) =>
              item.variantId === safeVariantId
                ? { ...item, quantity: item.quantity + 1 }
                : item
            ),
            isOpen: openDrawerImmediately,
            lastAddedTitle: newItem.title,
          });
        } else {
          set({
            items: [
              ...currentItems,
              { ...newItem, variantId: safeVariantId, quantity: 1 },
            ],
            isOpen: openDrawerImmediately,
            lastAddedTitle: newItem.title,
          });
        }
      },

      removeItem: (variantId) =>
        set({
          items: get().items.filter((item) => item.variantId !== variantId),
        }),

      updateQuantity: (variantId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(variantId);
          return;
        }
        set({
          items: get().items.map((item) =>
            item.variantId === variantId ? { ...item, quantity } : item
          ),
        });
      },

      clearCart: () => set({ items: [] }),

      getTotalItems: () =>
        get().items.reduce((total, item) => total + item.quantity, 0),

      getSubtotal: () =>
        get().items.reduce(
          (total, item) => total + item.price * item.quantity,
          0
        ),
    }),
    {
      name: "miso-cart-storage",
      partialize: (state) => ({ items: state.items }),
    }
  )
);
