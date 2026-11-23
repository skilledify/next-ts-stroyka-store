"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartItem, Product } from "@/lib/types";

/** Информация о последнем добавлении — используется для popup в шапке. */
export type LastAdded = {
  product: Product;
  quantity: number;
  /** Меняется при каждом добавлении, чтобы popup открывался и при повторном клике. */
  token: number;
};

type CartStore = {
  items: CartItem[];
  lastAdded: LastAdded | null;
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (id: number) => void;
  setQuantity: (id: number, quantity: number) => void;
  clearCart: () => void;
  count: () => number;
  total: () => number;
};

let addToken = 0;

export const useCart = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      lastAdded: null,
      addItem: (product, quantity = 1) =>
        set((state) => {
          const added = Math.max(1, Math.floor(quantity));
          const existing = state.items.find((item) => item.product.id === product.id);
          const items = existing
            ? state.items.map((item) =>
                item.product.id === product.id
                  ? { ...item, quantity: Math.min(99, item.quantity + added) }
                  : item
              )
            : [...state.items, { product, quantity: added }];

          return {
            items,
            lastAdded: { product, quantity: added, token: ++addToken },
          };
        }),
      removeItem: (id) =>
        set((state) => ({ items: state.items.filter((item) => item.product.id !== id) })),
      setQuantity: (id, quantity) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.product.id === id ? { ...item, quantity: Math.max(1, Math.min(99, quantity)) } : item
          ),
        })),
      clearCart: () => set({ items: [], lastAdded: null }),
      count: () => get().items.reduce((sum, item) => sum + item.quantity, 0),
      total: () => get().items.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    }),
    {
      name: "stroyka-cart",
      // В localStorage сохраняем только товары: popup и счётчик вычисляются на клиенте.
      partialize: (state) => ({ items: state.items }),
    }
  )
);
