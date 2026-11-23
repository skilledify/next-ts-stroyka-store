import Link from "next/link";

export default function NotFound() {
  return (
    <main className="main message-page">
      <section className="message-section">
        <div className="container">
          <div className="message-section__inner st-block">
            <div className="message-section__info">
              <h1 className="message-section__main-title">404</h1>
              <h2 className="message-section__title">Страница не найдена</h2>
              <p className="message-section__text">Неправильно набран адрес или такая страница больше не существует</p>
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
