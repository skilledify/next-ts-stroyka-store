"use client";

import { useState } from "react";
import { Check, Heart, Share2, ShoppingBasket, Truck, ShieldCheck } from "lucide-react";
import type { Product } from "@/lib/types";
import { formatPrice, cn } from "@/lib/utils";
import { useCart } from "@/store/cart";
import { Rating } from "./ui";
import ProductGallery from "./ProductGallery";

export default function ProductDetail({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [tab, setTab] = useState<"description" | "specs" | "reviews">("description");
  const [favorite, setFavorite] = useState(false);
  const addItem = useCart((state) => state.addItem);

  const handleAdd = () => {
    addItem(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <ProductGallery product={product} />

      <div>
        <Rating value={product.rating} count={product.reviews} className="mb-3" />
        <h1 className="text-2xl font-bold leading-tight md:text-3xl">{product.name}</h1>
        <p className="mt-2 text-sm text-muted">
          Артикул: {String(product.id).padStart(6, "0")} · Бренд: {product.brand}
        </p>

        <div className="mt-6 flex items-end gap-3">
          <span className="text-3xl font-bold">{formatPrice(product.price)}</span>
          {product.oldPrice && <span className="pb-1 text-lg text-muted line-through">{formatPrice(product.oldPrice)}</span>}
          <span className="pb-1.5 text-sm text-muted">/{product.unit}</span>
        </div>

        <div className="mt-5 flex items-center gap-2 text-sm">
          <span className={cn("size-2 rounded-full", product.inStock ? "bg-success" : "bg-danger")} />
          <span className={product.inStock ? "text-success" : "text-danger"}>
            {product.inStock ? "В наличии" : "Нет в наличии"}
          </span>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <div className="inline-flex items-center rounded border border-line">
            <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="flex size-11 items-center justify-center text-xl hover:bg-surface" aria-label="Уменьшить">−</button>
            <span className="w-12 text-center font-semibold">{quantity}</span>
            <button onClick={() => setQuantity(quantity + 1)} className="flex size-11 items-center justify-center text-xl hover:bg-surface" aria-label="Увеличить">+</button>
          </div>
          <button onClick={handleAdd} disabled={!product.inStock} className={cn("btn-primary h-11 min-w-[190px]", added && "bg-success hover:bg-success")}>
            {added ? <><Check className="size-5" /> Товар в корзине</> : <><ShoppingBasket className="size-5" /> В корзину</>}
          </button>
          <button onClick={() => setFavorite((f) => !f)} aria-label="В избранное" className="flex size-11 items-center justify-center rounded border border-line hover:border-ink">
            <Heart className={cn("size-5", favorite && "fill-danger text-danger")} />
          </button>
          <button aria-label="Поделиться" className="flex size-11 items-center justify-center rounded border border-line hover:border-ink">
            <Share2 className="size-5" />
          </button>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-line pt-6 text-sm sm:flex-row sm:gap-8">
          <div className="flex items-center gap-2"><Truck className="size-5 text-muted" /> Доставка от 1 дня</div>
          <div className="flex items-center gap-2"><ShieldCheck className="size-5 text-muted" /> Гарантия 12 месяцев</div>
        </div>

        <div className="mt-8">
          <div className="flex gap-6 border-b border-line">
            {[
              { key: "description", label: "Описание" },
              { key: "specs", label: "Характеристики" },
              { key: "reviews", label: `Отзывы (${product.reviews})` },
            ].map((item) => (
              <button
                key={item.key}
                onClick={() => setTab(item.key as typeof tab)}
                className={cn(
                  "border-b-2 pb-3 text-sm font-semibold transition-colors",
                  tab === item.key ? "border-brand-dark text-ink" : "border-transparent text-muted hover:text-ink"
                )}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="pt-5 text-sm leading-relaxed text-ink-soft">
            {tab === "description" && <p>{product.description}</p>}
            {tab === "specs" && (
              <dl className="divide-y divide-line">
                {product.specs.map((spec) => (
                  <div key={spec.label} className="flex justify-between gap-4 py-2.5">
                    <dt className="text-muted">{spec.label}</dt>
                    <dd className="text-right font-medium">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            )}
            {tab === "reviews" && (
              <div className="space-y-4">
                <p>Пока нет отзывов об этом товаре. Станьте первым, кто поделится впечатлением!</p>
                <button className="btn-outline">Оставить отзыв</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
