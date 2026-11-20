"use client";

import Link from "next/link";
import { Heart, ShoppingBasket } from "lucide-react";
import { useState } from "react";
import type { Product } from "@/lib/types";
import { formatPrice, cn } from "@/lib/utils";
import { Rating } from "./ui";
import { useCart } from "@/store/cart";

export default function ProductCard({ product, className }: { product: Product; className?: string }) {
  const [added, setAdded] = useState(false);
  const [favorite, setFavorite] = useState(false);
  const addItem = useCart((state) => state.addItem);

  const handleAdd = () => {
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  return (
    <article className={cn("group relative flex flex-col rounded border border-line bg-white transition-shadow hover:shadow-lg", className)}>
      <div className="relative aspect-square overflow-hidden bg-white p-3">
        <Link href={`/product/${product.slug}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={product.image}
            alt={product.name}
            className="size-full object-contain transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
          />
        </Link>
        <div className="absolute left-3 top-3 flex flex-col gap-1">
          {product.badge === "hit" && <span className="rounded bg-[#ff7043] px-2 py-1 text-[10px] font-bold uppercase text-white">Хит</span>}
          {product.badge === "sale" && <span className="rounded bg-danger px-2 py-1 text-[10px] font-bold uppercase text-white">Скидка</span>}
          {product.badge === "new" && <span className="rounded bg-success px-2 py-1 text-[10px] font-bold uppercase text-white">Новинка</span>}
        </div>
        <button
          onClick={() => setFavorite((f) => !f)}
          aria-label="В избранное"
          className="absolute right-3 top-3 flex size-8 items-center justify-center rounded-full bg-white shadow-sm transition-colors hover:text-danger"
        >
          <Heart className={cn("size-4", favorite && "fill-danger text-danger")} />
        </button>
        {!product.inStock && (
          <div className="absolute inset-0 flex items-center justify-center bg-white/70">
            <span className="rounded bg-ink px-3 py-1.5 text-xs font-semibold text-white">Нет в наличии</span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-3 pt-0">
        <Rating value={product.rating} count={product.reviews} className="mb-2" />
        <Link
          href={`/product/${product.slug}`}
          className="line-clamp-3-custom min-h-[54px] text-sm font-medium leading-[1.4] hover:text-[#b8860b]"
        >
          {product.name}
        </Link>
        <div className="mt-auto flex items-end justify-between gap-2 pt-3">
          <div>
            <div className="text-lg font-bold leading-none">{formatPrice(product.price)}</div>
            {product.oldPrice && (
              <div className="mt-1 text-xs text-muted line-through">{formatPrice(product.oldPrice)}</div>
            )}
          </div>
          <button
            onClick={handleAdd}
            disabled={!product.inStock}
            aria-label="Добавить в корзину"
            className={cn(
              "flex size-10 shrink-0 items-center justify-center rounded transition-colors disabled:cursor-not-allowed disabled:opacity-40",
              added ? "bg-success text-white" : "bg-brand hover:bg-brand-dark"
            )}
          >
            {added ? <span className="text-lg">✓</span> : <ShoppingBasket className="size-5" />}
          </button>
        </div>
        <span className="mt-2 text-[11px] text-muted">/{product.unit}</span>
      </div>
    </article>
  );
}
