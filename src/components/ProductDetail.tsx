"use client";

import { useState, type FormEvent } from "react";
import type { Product } from "@/lib/types";
import { legacyPopularProducts } from "@/lib/legacy-data";
import { useCart } from "@/store/cart";
import { QuantityStepper } from "./ui";
import ProductGallery from "./ProductGallery";
import ProductCard from "./ProductCard";

const popularProducts: Product[] = legacyPopularProducts.slice(0, 4).map((item, index) => ({
  id: 2000 + index,
  slug: `product-${(index % 35) + 1}`,
  name: item.name,
  category: "building-materials",
  categoryName: "Строительные материалы",
  brand: "СтройкаСтор",
  price: Number(item.price.replace(/\s/g, "")),
  rating: 5,
  reviews: 12,
  image: item.image,
  unit: "шт.",
  inStock: true,
  description: "",
  specs: [],
}));

/** Карточка товара страницы товара: точная структура legacy .product-card. */
export default function ProductDetail({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);
  const [favorite, setFavorite] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const addItem = useCart((state) => state.addItem);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    addItem(product, quantity);
  };

  return (
    <>
      <section className="product-section st-block">
        <div className="container">
          <div className="product-section__inner">
            <h1 className="product-section__title hero-title page-title">{product.categoryName}</h1>
            <article
              className={`product-section__block product-card${product.inStock ? "" : " no-active"}`}
            >
              <div className="product-card__info">
                <ProductGallery product={product} />
                <div className="product-card__info-block">
                  <h2 className="product-card__info-title main-title">{product.name}</h2>
                  <div className="product-card__mark">
                    <span className="product-card__mark-icon">
                      <svg>
                        <use href="/images/icons/icons.svg#broken-circle" />
                      </svg>
                    </span>
                    <span className="product-card__mark-active">В наличии</span>
                    <span className="product-card__mark-no-active">Нет в наличии</span>
                  </div>
                  <form
                    action="#"
                    className="product-card__info-form add-product-form"
                    name="add-to-basket"
                    onSubmit={handleSubmit}
                  >
                    <span className="product-card__info-price currency">{product.price}</span>
                    <button
                      type="submit"
                      className="add-product-form__submit main-btn main-btn--yellow"
                      disabled={!product.inStock}
                    >
                      В корзину
                    </button>
                    <QuantityStepper value={quantity} onChange={setQuantity} min={1} max={99} />
                  </form>
                  <div className="product-card__provider">
                    Поставщик: <span>Аксон</span>
                  </div>
                  <span className="product-card__provider-detail">
                    Доставка осуществляется курьерами поставщика или службой курьеров Достависта. Также товар можно
                    забрать самостоятельно от поставщика
                  </span>
                  <button
                    type="button"
                    className="link"
                    style={{ display: "block", marginTop: 16, padding: 0, border: 0, background: "transparent", cursor: "pointer" }}
                    onClick={() => setFavorite((value) => !value)}
                  >
                    {favorite ? "В избранном" : "В избранное"}
                  </button>
                </div>
              </div>

              <section className="product-card__descr more-block">
                <div
                  className="product-card__descr-inner more-block__body"
                  style={expanded ? { height: "auto", overflow: "visible" } : undefined}
                >
                  <h2 className="product-card__descr-title main-title">Описание</h2>
                  <p>Штукатурка Волма Слой, 30кг</p>
                  <p>Штукатурка на гипсовой основе для ручного нанесения.</p>
                  <h3>НАЗНАЧЕНИЕ:</h3>
                  <ul>
                    <li>
                      Выравнивание оснований в помещениях нормальной влажности перед нанесением декоративного слоя;
                    </li>
                    <li>
                      Создание ровной поверхности на цементных, цементно-известковых, бетонных, кирпичных, гипсовых и
                      гипсокартонных плоскостях.
                    </li>
                  </ul>
                  <h3>ПРЕИМУЩЕСТВА:</h3>
                  <ul>
                    <li>Экономичная (расход продукта 8-9 кг на 1 кв.м, не требует покрытия шпаклевкой);</li>
                    <li>Пластичная;</li>
                    <li>Слой нанесения от 5 до 60мм;</li>
                    <li>Можно использовать для создания декоративных поверхностей.</li>
                  </ul>
                  <h3>ИНСТРУКЦИЯ ПО ПРИМЕНЕНИЮ:</h3>
                  <h4>Подготовка основания:</h4>
                  <p>
                    Поверхность нужно очистить и просушить. Вещества, ослабляющие сцепление с поверхностью, такие как
                    жир, пыль и т.п. должны быть удалены.
                  </p>
                  <p>Температурный режим в помещении должен быть не ниже +5 градусов.</p>
                  <p>
                    Основания, хорошо впитывающие влагу, предварительно обработать составом «ВОЛМА-Универсал» или
                    «ВОЛМА-Интерьер». Гладкие (например, бетон) обработать составом «Волма-Контакт», просушить.
                  </p>
                  <h4>Приготовление смеси:</h4>
                  <p>Емкость, в которой будут производить замес, и рабочий инструмент должны быть чистыми и сухими.</p>
                  <p>В воду комнатной температуры постепенно всыпать смесь из расчета на 1 кг смеси – 0,6-0,65 л воды</p>
                  <p>Замешивать строительным миксером или дрелью с насадкой. Смесь должна стать однородной.</p>
                  <p>
                    Дать отстояться в течение нескольких минут и снова замешать. Раствор можно наносить в течение 20
                    минут.
                  </p>
                  <h4>Нанесение:</h4>
                  <p>Смесь наносить ручным способом, используя железный шпатель. Разровнять h-образным правилом.</p>
                  <p>
                    Если состав наносится в два слоя, то на первый до высыхания наносятся насечки, после полного
                    высыхания наносится второй слой. После схватывания последнего слоя (примерно через 60 минут)
                    правилом трапецией подрезать неровности.
                  </p>
                  <p>Если в работе использовались маячки, рекомендуется их удалить и заделать оставшиеся углубления.</p>
                  <p>
                    Для того чтобы загладить поверхность нужно через 10-20 минут после подрезки смочить водой,
                    используя губчатую терку, и затереть круговыми движениями.
                  </p>
                  <p>Далее загладить металлическим шпателем.</p>
                  <p>
                    Для того чтобы поверхность стала глянцевой нужно в течение суток, но не ранее трех часов, повторно
                    смочить поверхность водой и загладить шпателем.
                  </p>
                  <h3>РЕКОМЕНДАЦИИ:</h3>
                  <p>
                    После окончания штукатурных работ основание рекомендуется прогрунтовать поверхности, которые не
                    будут штукатуриться (пол, окна, мебель и т.п.) необходимо закрывать;
                  </p>
                  <p>Использованные инструмент и емкости необходимо вымыть водой после завершения работ.</p>
                  <h3>МЕРЫ ПРЕДОСТОРОЖНОСТИ:</h3>
                  <p>При работе защищать кожу, глаза и дыхательные пути.</p>
                </div>
                <button
                  type="button"
                  className="product-card__descr-more more-block__btn"
                  onClick={() => setExpanded((value) => !value)}
                >
                  Показать еще
                </button>
              </section>
            </article>
          </div>
        </div>
      </section>

      <section className="popular-prod st-block">
        <div className="container">
          <div className="popular-prod__inner">
            <h2 className="title-block__title main-title">Популярные товары</h2>
          </div>
          <ul className="popular-prod__grid">
            {popularProducts.map((item) => (
              <ProductCard key={item.id} product={item} className="popular-prod__item" />
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
