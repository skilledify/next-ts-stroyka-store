"use client";

import Link from "next/link";
import type { Product } from "@/lib/types";
import LegacyPicture from "./LegacyPicture";
import { useCart } from "@/store/cart";

/** Карточка товара в точности как legacy .product-item. */
export default function ProductCard({
  product,
  className = "",
}: {
  product: Product;
  className?: string;
}) {
  const addItem = useCart((state) => state.addItem);

  return (
    <li className={`product-item${className ? ` ${className}` : ""}`}>
      <Link href={`/product/${product.slug}`} className="product-item__img-block">
        <LegacyPicture src={product.image} alt={`Изображение - ${product.name}`} />
      </Link>
      <Link href={`/product/${product.slug}`} className="product-item__name three-rows-dots">
        {product.name}
      </Link>
      <div className="product-item__price currency">
        {new Intl.NumberFormat("ru-RU").format(product.price)}
      </div>
      <div className="popular-prod__link-block">
        <button
          type="button"
          className="popular-prod__link main-btn main-btn--yellow"
          onClick={() => addItem(product)}
        >
          В корзину
        </button>
      </div>
    </li>
  );
}
