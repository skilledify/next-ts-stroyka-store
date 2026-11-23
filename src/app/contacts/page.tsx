import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui";
import LegacyPicture from "@/components/LegacyPicture";

export const metadata: Metadata = { title: "Контакты" };

export default function ContactsPage() {
  return (
    <main className="main contacts-page">
      <div className="container">
        <Breadcrumbs items={[{ label: "Контакты" }]} className="contacts-page__broadcrumbs" />
      </div>

      <section className="map-section st-block">
        <div className="container">
          <div className="map-section__inner">
            <h1 className="map-section__title page-title">Контакты</h1>
            <div className="map-section__map" id="map" style={{ position: "relative" }}>
              <LegacyPicture
                src="/images/temp/contacts-page/map.webp"
                alt="Карта"
                imgProps={{ style: { position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" } }}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="contacts-section st-block">
        <div className="container">
          <div className="contacts-section__inner">
            <h2 className="contacts-section__title main-title">ООО «СтройкаСтор»</h2>
            <address className="contacts-section__body">
              <div className="contacts-section__body-col">
                <p>
                  115114, г. Москва, Дербеневская<br /> набережная, д. 7, стр. 8
                </p>
                <p>
                  <span>Павелецкая</span>
                  <span>Автобусы 13, 106, 158, 184, 632</span>
                  <span>Остановка «Дербеневская наб., д. 7»</span>
                </p>
              </div>
              <div className="contacts-section__body-col">
                <ul className="contacts-section__body-list">
                  <li>ОГРН: 1047796688554</li>
                  <li>ИНН 7703528301</li>
                  <li>КПП 774850001</li>
                  <li>ОКТМО 45380000</li>
                  <li>ОГРН 1047796688554</li>
                  <li>Расчетный рублевый счет: 40702810900001403352</li>
                  <li>Банк: АО «Сбербанк» г. Москва</li>
                  <li>Корреспондентский счет: 30101810200000000700</li>
                  <li>БИК: 044525700</li>
                </ul>
              </div>
              <div className="contacts-section__body-col">
                <p>
                  <span>Поддержка клиентов</span>
                  <span>info@stroykastore.ru</span>
                </p>
              </div>
            </address>
          </div>
        </div>
      </section>

      <section className="about-us st-block">
        <div className="about-us__container">
          <div className="about-us__inner">
            <div className="container">
              <div className="about-us__info-wrapper">
                <div className="about-us__info">
                  <h2 className="about-us__title main-title">О компании</h2>
                  <div className="about-us__text">
                    <p>
                      В СтройкаСтор вы всегда можете купить все необходимые товары для ремонта домаи дачи. Хотите
                      сделать ремонт в квартире? Строите загородный дом? Используйте строительные и отделочные материалы
                      из нашего каталога.
                    </p>
                    <p>
                      Быстрая доставка строительных товаров по низким ценам сделает ваши покупки более приятными.
                      Ремонт может стоить дешево, если делать его с нами. Для вас всегда в наличии более 30 000 товаров
                      для строительства по низким ценам каждый день. СтройкаСтор — это широкий ассортимент товаров для
                      дома и ремонта недорого; Возможность заказать строительные и отделочные материалы для дома и дачи.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
