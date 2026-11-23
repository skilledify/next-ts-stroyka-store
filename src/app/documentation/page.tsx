import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/ui";

export const metadata: Metadata = { title: "Документация" };

const documents = [
  { header: "Оферта «Безопасная сделка»", name: "Оферта «Безопасная сделка»", info: "PDF · 10 МБ" },
  { header: "Политика конфиденциальности", name: "Политика конфиденциальности", info: "PDF · 10 МБ" },
  { header: "Оферта", name: "Оферта доставки", info: "PDF · 10 МБ" },
];

export default function DocumentationPage() {
  return (
    <main className="main documentation-page">
      <div className="container">
        <Breadcrumbs items={[{ label: "Документация" }]} className="documentation-page__broadcrumbs" />
      </div>

      <section className="documentation-info st-block">
        <div className="container">
          <div className="documentation-info__inner">
            <h1 className="documentation-info__title hero-title page-title">Документация</h1>
            <div className="documentation-info__row">
              {documents.map((doc) => (
                <div className="documentation-info__item download-document" key={doc.name}>
                  <div className="download-document__header">
                    <div className="download-document__header-inner">
                      <p className="download-document__header-title">{doc.header}</p>
                    </div>
                  </div>
                  <p className="download-document__name">{doc.name}</p>
                  <div className="download-document__body">
                    <span className="download-document__info">{doc.info}</span>
                    <Link href="#" download="" className="download-document__link main-btn main-btn--yellow">
                      Скачать
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
