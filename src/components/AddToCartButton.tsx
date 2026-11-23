"use client";

import type { Product } from "@/lib/types";
import { useCart } from "@/store/cart";

/**
 * Единая кнопка «В корзину» для всех страниц.
 * Добавляет товар в стор, который, в свою очередь, открывает popup в шапке.
 */
export default function AddToCartButton({
  product,
  quantity = 1,
  className = "",
  children = "В корзину",
  disabled = false,
}: {
  product: Product;
  quantity?: number;
  className?: string;
  children?: React.ReactNode;
  disabled?: boolean;
}) {
  const addItem = useCart((state) => state.addItem);

  return (
    <button
      type="button"
      className={className}
      disabled={disabled || !product.inStock}
      onClick={() => addItem(product, quantity)}
    >
      {children}
    </button>
  );
}
