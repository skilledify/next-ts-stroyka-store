import type { Metadata } from "next";
import { PageHero, Accordion } from "@/components/ui";

export const metadata: Metadata = { title: "Возврат товара" };

const faq = [
  { title: "В течение какого срока можно вернуть товар?", content: "Вернуть товар надлежащего качества можно в течение 14 дней с момента покупки. Для отдельных категорий товаров сроки установлены законом РФ." },
  { title: "Как оформить возврат?", content: "Позвоните нам или отправьте заявку на info@stroykastore.ru. Мы согласуем способ возврата и сроки возврата денежных средств." },
  { title: "Как быстро вернутся деньги?", content: "Денежные средства возвращаются на тот же способ оплаты в течение 3–10 рабочих дней с момента получения товара продавцом." },
  { title: "Можно ли вернуть товар ненадлежащего качества?", content: "Да. В этом случае мы также компенсируем расходы на доставку возврата. Для этого потребуется приложить фото и описание дефекта." },
];

export default function ReturnPage() {
  return (
    <main>
      <PageHero
        title="Возврат товара"
        image="/images/remove-page/remove-page-bg.webp"
        breadcrumbs={[{ label: "Возврат" }]}
        subtitle="Простые и прозрачные условия возврата"
      />
      <div className="container-page py-10">
        <div className="grid gap-8 md:grid-cols-3">
          {[
            { n: "01", title: "Подайте заявку", text: "Свяжитесь с нами удобным способом и сообщите о намерении вернуть товар." },
            { n: "02", title: "Отправьте товар", text: "Мы согласуем адрес и способ возврата — самовывоз или доставка за наш счёт." },
            { n: "03", title: "Получите деньги", text: "После проверки товара деньги вернутся на ваш способ оплаты." },
          ].map((step) => (
            <div key={step.n} className="rounded border border-line bg-white p-6">
              <span className="text-3xl font-bold text-brand-dark">{step.n}</span>
              <h3 className="mt-3 mb-2 text-lg font-semibold">{step.title}</h3>
              <p className="text-sm leading-relaxed text-ink-soft">{step.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 max-w-3xl">
          <h2 className="section-title mb-6">Частые вопросы</h2>
          <Accordion items={faq} />
        </div>
      </div>
    </main>
  );
}
