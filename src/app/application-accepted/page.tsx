import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Заявка принята" };

export default function ApplicationAcceptedPage() {
  return (
    <main className="main message-page">
      <section className="message-section">
        <div className="container">
          <div className="message-section__inner st-block">
            <div className="message-section__info">
              <svg className="message-section__icon">
                <use href="/images/icons/icons.svg#accept" />
              </svg>
              <h1 className="message-section__main-title">Спасибо!</h1>
              <p className="message-section__text message-section__text--thanks">
                Ваша заявка принята. Мы свяжемся с вами в ближайшее время
              </p>
              <Link href="/" className="message-section__link main-btn main-btn--yellow">
                Перейти на главную
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
