import type { Metadata } from "next";
import { PageHero, Accordion } from "@/components/ui";
import { ContactForm } from "@/components/Forms";

export const metadata: Metadata = { title: "Доставка и оплата" };

const payments = [
  { name: "Visa", image: "/images/icons/visa.webp" },
  { name: "Mastercard", image: "/images/icons/mastercard.webp" },
  { name: "Maestro", image: "/images/icons/maestro.webp" },
  { name: "МИР", image: "/images/icons/mir.webp" },
];

const faq = [
  { title: "Какие способы оплаты доступны?", content: "Вы можете оплатить заказ онлайн банковской картой, через СБП или при получении наличными/картой курьеру." },
  { title: "Безопасна ли оплата на сайте?", content: "Да. Все платежи проходят через защищённый платёжный шлюз с шифрованием данных по протоколу TLS." },
  { title: "Можно ли оплатить по счёту?", content: "Для юридических лиц мы предоставляем счёт и все закрывающие документы. Укажите это в комментарии к заказу." },
];

export default function PaymentPage() {
  return (
    <main>
      <PageHero
        title="Доставка и оплата"
        image="/images/payment-page/hero-bg.webp"
        breadcrumbs={[{ label: "Доставка и оплата" }]}
        subtitle="Все способы оплаты и условия доставки в одном месте"
      />
      <div className="container-page py-10">
        <div className="grid gap-8 lg:grid-cols-2">
          <article className="rounded border border-line bg-white p-6">
            <h2 className="mb-4 text-xl font-bold">Способы оплаты</h2>
            <p className="mb-5 text-sm leading-relaxed text-ink-soft">
              Мы принимаем все популярные банковские карты и системы оплаты. Оплатить заказ можно
              онлайн на сайте или при получении.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              {payments.map((p) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={p.name} src={p.image} alt={p.name} className="h-8 w-auto" />
              ))}
            </div>
          </article>

          <article className="rounded border border-line bg-white p-6">
            <h2 className="mb-4 text-xl font-bold">Условия доставки</h2>
            <p className="text-sm leading-relaxed text-ink-soft">
              Доставка по Москве — от 1 дня, по России — от 3 дней. Бесплатная доставка при заказе
              от 10 000 ₽. Самовывоз со склада — бесплатно в день заказа.
            </p>
          </article>
        </div>

        <div className="mt-8 max-w-3xl"><Accordion items={faq} /></div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <div>
            <h2 className="section-title mb-4">Остались вопросы?</h2>
            <p className="text-sm leading-relaxed text-ink-soft">
              Заполните форму, и наш менеджер свяжется с вами для уточнения деталей доставки и оплаты.
            </p>
          </div>
          <ContactForm />
        </div>
      </div>
    </main>
  );
}
