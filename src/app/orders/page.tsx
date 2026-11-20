import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import { orders } from "@/lib/data";
import { formatPrice } from "@/lib/utils";

export const metadata: Metadata = { title: "Заказы" };

const statusMap = {
  delivered: { label: "Доставлен", className: "bg-success/10 text-success" },
  processing: { label: "В обработке", className: "bg-brand/30 text-ink" },
  cancelled: { label: "Отменён", className: "bg-danger/10 text-danger" },
};

export default function OrdersPage() {
  return (
    <main>
      <PageHero title="Мои заказы" image="/images/orders-page/hero-bg.webp" breadcrumbs={[{ label: "Заказы" }]} />
      <div className="container-page py-10">
        <div className="space-y-4">
          {orders.map((order) => {
            const status = statusMap[order.status];
            return (
              <article key={order.id} className="rounded border border-line bg-white">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-surface/60 px-5 py-4">
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-1 text-sm">
                    <span className="font-semibold">Заказ № {order.id}</span>
                    <span className="text-muted">от {order.date}</span>
                    <span className={`rounded px-2.5 py-1 text-xs font-semibold ${status.className}`}>{status.label}</span>
                  </div>
                  <span className="font-bold">{formatPrice(order.total)}</span>
                </div>
                <div className="divide-y divide-line px-5">
                  {order.items.map((item, i) => (
                    <div key={i} className="flex items-center gap-4 py-3">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={item.image} alt="" className="size-14 object-contain" />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium">{item.name}</p>
                        <p className="text-xs text-muted">{item.quantity} шт. × {formatPrice(item.price)}</p>
                      </div>
                      <span className="text-sm font-semibold">{formatPrice(item.price * item.quantity)}</span>
                    </div>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </main>
  );
}
