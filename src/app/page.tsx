"use client";

import Link from "next/link";
import HeroSlider from "@/components/HeroSlider";
import ReviewsSlider from "@/components/ReviewsSlider";
import LegacyPicture from "@/components/LegacyPicture";
import {
  legacyPromotions,
  legacyPopularCategories,
  legacyPopularProducts,
  legacyPopularBrands,
} from "@/lib/legacy-data";
import type { Product } from "@/lib/types";
import { useCart } from "@/store/cart";

// Соответствие категорий legacy существующим страницам каталога.
const legacyCategorySlugs = [
  "plumbing", // Душевые
  "building-materials", // Пиломатериалы
  "floor-coverings", // Линолеум
  "wall-decoration", // Обои
  "tools", // Инструменты
  "building-materials", // Товары для дачи
  "doors-windows", // Окна
  "doors-windows", // Двери
  "plumbing", // Сантехника
  "paints-varnishes", // Краски
  "electrical", // Электротовары
  "wall-decoration", // Интерьер
];

function legacyProduct(index: number, name: string, price: string, image: string, oldPrice?: string): Product {
  return {
    id: 1000 + index,
    slug: `product-${(index % 35) + 1}`,
    name,
    category: "building-materials",
    categoryName: "Строительные материалы",
    brand: "СтройкаСтор",
    price: Number(price.replace(/\s/g, "")),
    oldPrice: oldPrice ? Number(oldPrice.replace(/\s/g, "")) : undefined,
    rating: 5,
    reviews: 0,
    image,
    unit: "шт.",
    inStock: true,
    description: "",
    specs: [],
  };
}

function AddToCartButton({ product, className }: { product: Product; className: string }) {
  const addItem = useCart((state) => state.addItem);
  return (
    <button type="button" className={className} onClick={() => addItem(product)}>
      В корзину
    </button>
  );
}

function MoreButton({ href, label, dataDt }: { href: string; label: string; dataDt: string }) {
  return (
    <Link
      href={href}
      className="title-block__more-btn main-btn main-btn--right-icon dynamic-transfer"
      data-dt={dataDt}
    >
      <span>{label}</span>
      <svg>
        <use href="/images/icons/icons.svg#chevron-right24" />
      </svg>
    </Link>
  );
}

export default function HomePage() {
  return (
    <main className="main">
      <HeroSlider />

      <section className="promotions st-block">
        <div className="container">
          <div className="promotions__inner">
            <div className="promotions__title-block title-block">
              <h2 className="title-block__title main-title">Акции</h2>
              <MoreButton href="/catalog" label="Все акции" dataDt="promotions__grid,after,600,max" />
            </div>
            <ul className="promotions__grid">
              {legacyPromotions.map((promo, index) => (
                <li className="promotions__item product-promo" key={promo.name}>
                  <Link href={`/product/product-${index + 1}`} className="product-promo__img-block">
                    <LegacyPicture
                      src={promo.image}
                      alt="изображение продукта"
                      imgClassName="product-promo__img"
                    />
                    <div className="product-promo__label product__label _active" aria-hidden="true">
                      {promo.label}
                    </div>
                  </Link>
                  <Link href={`/product/product-${index + 1}`} className="product-promo__name three-rows-dots">
                    {promo.name}
                  </Link>
                  <span className="product-promo__price">
                    <span className="product-promo__actual-price currency">{promo.price}</span>
                    <span className="product-promo__old-price currency">{promo.oldPrice}</span>
                  </span>
                  <AddToCartButton
                    product={legacyProduct(index, promo.name, promo.price, promo.image, promo.oldPrice)}
                    className="product-promo__add main-btn main-btn--yellow"
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="popular-cat st-block">
        <div className="container">
          <div className="popular-cat__inner">
            <div className="popular-cat__title-block title-block">
              <h2 className="title-block__title main-title">Популярные категории</h2>
              <MoreButton href="/catalog" label="Все категории" dataDt="popular-cat__grid,after,600,max" />
            </div>
            <div className="popular-cat__grid">
              {legacyPopularCategories.map((category, index) => (
                <Link
                  key={category.name}
                  href={`/category/${legacyCategorySlugs[index]}`}
                  className="popular-cat__item popular-cat-link"
                >
                  <LegacyPicture src={category.image} alt={`${category.name} - фоновое изображение`} />
                  <p className="popular-cat-link__name">{category.name}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="popular-prod st-block">
        <div className="container">
          <div className="popular-prod__inner">
            <div className="popular-prod__title-block title-block">
              <h2 className="title-block__title main-title">Популярные товары</h2>
              <MoreButton href="/catalog" label="Все категории" dataDt="popular-prod__grid,after,600,max" />
            </div>
            <ul className="popular-prod__grid">
              {legacyPopularProducts.map((item, index) => (
                <li className="popular-prod__item product-item" key={item.name}>
                  <Link href={`/product/product-${index + 1}`} className="product-item__img-block">
                    <LegacyPicture src={item.image} alt={`Изображение - ${item.name}`} />
                  </Link>
                  <Link href={`/product/product-${index + 1}`} className="product-item__name three-rows-dots">
                    {item.name}
                  </Link>
                  <div className="product-item__price currency">{item.price}</div>
                  <div className="popular-prod__link-block">
                    <AddToCartButton
                      product={legacyProduct(100 + index, item.name, item.price, item.image)}
                      className="popular-prod__link popular-prod__link--full main-btn main-btn--yellow"
                    />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="popular-brands st-block">
        <div className="container">
          <div className="popular-brands__inner">
            <div className="popular-brands__title-block title-block">
              <h2 className="title-block__title main-title">Популярные бренды</h2>
              <MoreButton href="/brands" label="Все бренды" dataDt="popular-brands__grid,after,600,max" />
            </div>
            <div className="popular-brands__grid">
              {legacyPopularBrands.map((brand) => (
                <Link key={brand.name} href="/brands" className="popular-brands__item brand-item">
                  <LegacyPicture src={brand.image} alt={brand.name} />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ReviewsSlider />

      <section className="about-us">
        <div className="about-us__container">
          <div className="about-us__inner">
            <div className="container">
              <div className="about-us__info-wrapper">
                <div className="about-us__info">
                  <h2 className="about-us__title main-title">О компании</h2>
                  <div className="about-us__text">
                    <p>
                      В СтройкаСтор вы всегда можете купить все необходимые товары для ремонта домаи дачи. Хотите
                      сделать ремонт в квартире? Строите загородный дом? Используйте строительные и отделочные
                      материалы из нашего каталога.
                    </p>
                    <p>
                      Быстрая доставка строительных товаров по низким ценам сделает ваши покупки более приятными.
                      Ремонт может стоить дешево, если делать его с нами. Для вас всегда в наличии более 30 000
                      товаров для строительства по низким ценам каждый день. СтройкаСтор — это широкий
                      ассортимент товаров для дома и ремонта недорого; Возможность заказать строительные и
                      отделочные материалы для дома и дачи.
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
