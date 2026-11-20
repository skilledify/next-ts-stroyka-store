import type { Metadata } from "next";
import { Truck, PackageCheck, MapPinned, Clock } from "lucide-react";
import { PageHero, Accordion } from "@/components/ui";

export const metadata: Metadata = { title: "Доставка" };

const deliveryOptions = [
  { icon: Truck, title: "Доставка по Москве", text: "От 1 дня. Стоимость от 490 ₽, бесплатно при заказе от 10 000 ₽.", price: "от 490 ₽" },
  { icon: MapPinned, title: "Доставка в регионы", text: "Транспортные компании. Срок 3–10 дней в зависимости от расстояния.", price: "от 990 ₽" },
  { icon: PackageCheck, title: "Самовывоз", text: "Из наших складов и магазинов-партнёров. Бесплатно в день заказа.", price: "бесплатно" },
  { icon: Clock, title: "Экспресс-доставка", text: "В течение 4 часов по Москве и ближайшему Подмосковью.", price: "от 1 490 ₽" },
];

const faq = [
  { title: "Как рассчитывается стоимость доставки?", content: "Стоимость зависит от объёма и веса заказа, а также от расстояния до точки доставки. Точную сумму вы увидите при оформлении заказа." },
  { title: "Когда я получу свой заказ?", content: "Заказы, оформленные до 16:00, отправляются в день оформления. Срок доставки по Москве — от 1 дня, в регионы — 3–10 дней." },
  { title: "Можно ли изменить адрес доставки?", content: "Да, если заказ ещё не передан в доставку. Позвоните нам или напишите на info@stroykastore.ru." },
  { title: "Что делать, если товар повреждён при доставке?", content: "Вскрывайте упаковку в присутствии курьера. При обнаружении повреждений составьте акт и свяжитесь с нами — мы заменим товар бесплатно." },
];

export default function DeliveryPage() {
  return (
    <main>
      <PageHero
        title="Доставка"
        image="/images/delivery-page/delivery-page-bg.webp"
        breadcrumbs={[{ label: "Доставка" }]}
        subtitle="Удобные способы доставки по Москве, области и всей России"
      />
      <section className="container-page py-10">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {deliveryOptions.map(({ icon: Icon, title, text, price }) => (
            <div key={title} className="rounded border border-line bg-white p-5">
              <div className="mb-4 flex size-11 items-center justify-center rounded bg-brand/30"><Icon className="size-5" /></div>
              <h3 className="mb-2 font-semibold">{title}</h3>
              <p className="min-h-[60px] text-sm leading-relaxed text-ink-soft">{text}</p>
              <p className="mt-3 text-sm font-bold">{price}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="bg-surface py-10">
        <div className="container-page">
          <h2 className="section-title mb-6">Частые вопросы о доставке</h2>
          <div className="max-w-3xl"><Accordion items={faq} /></div>
        </div>
      </section>
    </main>
  );
}
