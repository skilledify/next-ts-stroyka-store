import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui";
import LegacyPicture from "@/components/LegacyPicture";
import { orders } from "@/lib/data";

export const metadata: Metadata = { title: "Заказы" };

const statusLabels = {
  delivered: "Оплачен",
  processing: "В обработке",
  cancelled: "Отменён",
};

const PRODUCT_IMAGE = "/images/temp/orders-page/product-1.webp";
const PRODUCT_NAME = "Плита OSB-3 Kronospan 2500 х 1250 х 9 мм, хвойные породы";

export default function OrdersPage() {
  const rows = orders.flatMap((order) =>
    order.items.map((item) => ({ order, item }))
  );

  return (
    <main className="main orders-page">
      <PageHero
        title="Заказы"
        image="/images/orders-page/hero-bg.webp"
        breadcrumbs={[{ label: "Заказы" }]}
      />
      <section className="orders-section st-block">
        <div className="container">
          <h2 className="hidden">Список заказов</h2>
          <ul className="orders-section__column">
            {rows.map(({ order, item }, index) => (
              <li className="orders-section__item order-item" key={`${order.id}-${index}`}>
                <ul className="order-item__info">
                  <li className="order-item__img-block">
                    <LegacyPicture src={PRODUCT_IMAGE} alt="" imgClassName="order-item__img" />
                  </li>
                  <li className="order-item__product-info">
                    <Link href="/catalog" className="order-item__product-name">
                      {item.name || PRODUCT_NAME}
                    </Link>
                    <span className="order-item__product-price currency">
                      {new Intl.NumberFormat("ru-RU").format(item.price)}
                    </span>
                    <span className="order-item__product-quantity">{item.quantity} шт.</span>
                  </li>
                  <li className="order-item__order">
                    Заказ от {order.date}
                    <span>{order.id}</span>
                  </li>
                  <li className="order-item__status">
                    Статус
                    <span>{statusLabels[order.status]}</span>
                  </li>
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
