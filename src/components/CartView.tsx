"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowLeft, Trash2, ShoppingBasket } from "lucide-react";
import { useCart } from "@/store/cart";
import { formatPrice } from "@/lib/utils";
import { Breadcrumbs, QuantityStepper } from "./ui";
import { CheckoutForm } from "./Forms";
import ProductCard from "./ProductCard";
import { products } from "@/lib/data";

export default function CartView() {
  const items = useCart((state) => state.items);
  const setQuantity = useCart((state) => state.setQuantity);
  const removeItem = useCart((state) => state.removeItem);
  const [mounted, setMounted] = useState(false);

  // wait for client hydration before reading persisted cart
  useEffect(() => setMounted(true), []);

  const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const count = items.reduce((sum, item) => sum + item.quantity, 0);

  if (!mounted) {
    return <div className="container-page py-20 text-center text-muted">Загрузка корзины…</div>;
  }

  return (
    <main>
      <div className="container-page">
        <Breadcrumbs items={[{ label: "Корзина" }]} />
        <h1 className="page-title mb-6">Корзина</h1>
      </div>

      {items.length === 0 ? (
        <div className="container-page pb-16">
          <div className="rounded border border-line bg-white p-12 text-center">
            <ShoppingBasket className="mx-auto mb-4 size-12 text-muted" />
            <h2 className="mb-2 text-xl font-bold">Корзина пуста</h2>
            <p className="mb-6 text-sm text-muted">Добавьте товары из каталога, чтобы оформить заказ</p>
            <Link href="/catalog" className="btn-primary">Перейти в каталог</Link>
          </div>
        </div>
      ) : (
        <>
          <div className="container-page pb-6">
            <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
              <div className="space-y-3">
                {items.map((item) => (
                  <div key={item.product.id} className="flex gap-4 rounded border border-line bg-white p-3 sm:p-4">
                    <Link href={`/product/${item.product.slug}`} className="shrink-0">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={item.product.image} alt={item.product.name} className="size-20 object-contain sm:size-24" />
                    </Link>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <Link href={`/product/${item.product.slug}`} className="text-sm font-medium hover:text-[#b8860b]">
                        {item.product.name}
                      </Link>
                      <span className="mt-1 text-xs text-muted">Бренд: {item.product.brand}</span>
                      <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-3">
                        <QuantityStepper
                          value={item.quantity}
                          onChange={(v) => setQuantity(item.product.id, v)}
                        />
                        <div className="text-right">
                          <div className="font-bold">{formatPrice(item.product.price * item.quantity)}</div>
                          <div className="text-xs text-muted">{formatPrice(item.product.price)} / {item.product.unit}</div>
                        </div>
                        <button
                          onClick={() => removeItem(item.product.id)}
                          aria-label="Удалить"
                          className="flex size-9 items-center justify-center rounded text-muted hover:bg-surface hover:text-danger"
                        >
                          <Trash2 className="size-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
                <Link href="/catalog" className="inline-flex items-center gap-2 pt-2 text-sm text-ink-soft hover:text-ink">
                  <ArrowLeft className="size-4" /> Продолжить покупки
                </Link>
              </div>

              <aside className="h-fit rounded border border-line bg-white p-5">
                <h2 className="mb-4 text-lg font-bold">Итого</h2>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between"><span className="text-muted">Товары ({count})</span><span>{formatPrice(total)}</span></div>
                  <div className="flex justify-between"><span className="text-muted">Доставка</span><span>по тарифу</span></div>
                </div>
                <div className="mt-4 flex justify-between border-t border-line pt-4 text-lg font-bold">
                  <span>Итого</span><span>{formatPrice(total)}</span>
                </div>
              </aside>
            </div>

            <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
              <CheckoutForm total={total} />
            </div>
          </div>

          <div className="bg-surface py-10">
            <div className="container-page">
              <h2 className="section-title mb-6">Вас также может заинтересовать</h2>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                {products.slice(0, 5).map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>
          </div>
        </>
      )}
    </main>
  );
}
