import type { Metadata } from "next";
import { Accordion, PageHero } from "@/components/ui";

export const metadata: Metadata = { title: "Доставка" };

const steps = [
  { icon: "/images/icons/decorative-basket.svg", lines: ["Добавьте нужные товары", "в корзину и оплатите заказ"] },
  { icon: "/images/icons/decorative-bell.svg", lines: ["Получите уведомления", "о подтверждении вашего заказа"] },
  { icon: "/images/icons/decorative-box.svg", lines: ["После подтверждения", "мы сформируем ваш заказ"] },
  { icon: "/images/icons/decorative-map.svg", lines: ["Заберите из пунктов", "выдачи"] },
];

const answerFirst =
  "Есть товары, которые можно купить сразу на сервисе, и товары, для покупки которых нужно перейти на сайт магазина. Условия их получения отличаются.";
const answerSecond =
  "В этом разделе описаны условия для товаров, которые можно купить. Также некоторые товары, которые продаются на Маркете, доставляются непосредственно продавцамии имеют пометку об этом. Для таких товаров могут быть доступны не все возможности, описанные ниже.";

const faq = [
  { title: "Водитель уведомит меня о начале доставки?", paragraphs: [answerFirst, answerSecond] },
  {
    title: "Мне нужна помощь в разгрузке товара (дополнительная услуга), что делать?",
    paragraphs: [answerFirst, answerSecond, answerFirst],
  },
  { title: "Заказ доставили, что то от меня требуется?", paragraphs: [answerFirst, answerSecond] },
  {
    title: "Что делать если товар не тот, или ненадлежащего качества?",
    paragraphs: [answerFirst, answerSecond, answerFirst],
  },
  {
    title: "У меня крупный заказ (5 и более тонн груза), у вас есть доставка и разгрузка манипулятором?",
    paragraphs: [answerFirst, answerSecond],
  },
  { title: "Сколько времени дается на самостоятельную разгрузку товара?", paragraphs: [answerFirst, answerSecond, answerFirst] },
  {
    title: "Ваша доставка опоздала, как можно помочь вам улучшить свой уровень сервиса?",
    paragraphs: [answerFirst, answerSecond],
  },
].map(({ title, paragraphs }) => ({ title, content: paragraphs.join("\n\n") }));

export default function DeliveryPage() {
  return (
    <main className="main delivery-page">
      <PageHero
        title="Доставка"
        image="/images/delivery-page/delivery-page-bg.webp"
        breadcrumbs={[{ label: "Доставка" }]}
        subtitle="Доставка осуществляется курьерами поставщика или службой курьеров Достависта. Также товар можно забрать самостоятельно от поставщика"
      />

      <section className="delivery-info st-block">
        <div className="container">
          <div className="delivery-info__info">
            <h2 className="delivery-info__title main-title">Как сделать заказ: 4 простых шага</h2>
            <ul className="delivery-info__grid">
              {steps.map((step) => (
                <li className="delivery-info__item" key={step.icon}>
                  <img src={step.icon} alt="" className="delivery-info__icon" />
                  <p className="delivery-info__text">
                    {step.lines[0]} <br />
                    {step.lines[1]}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="delivery-spoller st-block">
        <div className="container">
          <div className="delivery-spoller__inner">
            <h2 className="delivery-spoller__title main-title">Часто задаваемые вопросы</h2>
            <Accordion items={faq} />
          </div>
        </div>
      </section>
    </main>
  );
}
