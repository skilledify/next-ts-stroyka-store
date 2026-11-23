"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { Category, Product } from "@/lib/types";
import { brands, products } from "@/lib/data";
import LegacyPicture from "./LegacyPicture";
import ProductCard from "./ProductCard";
import { Breadcrumbs } from "./ui";

/* -------------------------------------------------------------------------- */
/* Каталог (legacy catalog-page.html)                                         */
/* -------------------------------------------------------------------------- */

const CATALOG_BRANDS: [string, string][] = [
  ["akson", "Аксон"],
  ["a-progress", "A-progress.ru"],
  ["deshevo-stroy", "Дешево-Строй"],
  ["gde-material", "ГдеМатериал"],
  ["glav-snab", "ГлавСнаб"],
  ["germes-group", "Гермес Групп"],
  ["market-stroy", "Маркет-Строй"],
  ["mos-dobro-stroy", "МосДоброСтрой"],
  ["saturn", "Сатурн"],
  ["remont-3000", "Ремонт 3000"],
  ["roof-facade", "Roof&Facade"],
  ["stroitelnyy-dvor", "Строительный двор"],
  ["skladom", "Skladom.ru"],
  ["smart-complect", "Smart Complect"],
  ["konstruktor", "Конструктор"],
  ["rds", "RDS Строй"],
  ["stroitelnyy-online", "Строительный Онлайн"],
  ["stroykomplekt", "Стройкомплект"],
  ["stroitelniy-mir", "Строительный Мир"],
  ["stroimaterial-moskva", "Stroimaterial Moskva"],
  ["stroylandya", "Стройландия"],
  ["stroy-shopper", "Stroy Shopper"],
];

type CatalogSub = [name: string, excluded: number[]];
type CatalogItem = [name: string, image: string, slug: string, subs: CatalogSub[]];

const CATALOG_ITEMS: CatalogItem[] = [
  ["Сантехника", "plumbing", "plumbing", [
    ["Ванны", [3, 4]],
    ["Комплектующие для ванн", [6, 7, 8]],
    ["Душевые", []],
    ["Унитазы и биде", [1, 2, 3, 4]],
    ["Смесители", []],
    ["Душевое оборудование", [3, 4, 5, 6, 7, 8, 9]],
    ["Раковины", [3, 4, 5]],
    ["Пьедесталы для раковин", [1, 2, 3]],
  ]],
  ["Стройматериалы", "building-materials", "building-materials", [
    ["Сухие смеси", [10, 11, 12, 13]],
    ["Пиломатериалы", []],
    ["Гипсокартон", [8, 9, 10]],
    ["Профиль для гипсокартона", []],
    ["Изоляционные материалы", [5, 6, 7]],
    ["Армирующие материалы", [11, 12, 13, 14, 15]],
    ["Кровля", [12, 13, 14, 15]],
    ["Ленты строительные", [9, 10]],
  ]],
  ["Напольные покрытия", "floor-coverings", "floor-coverings", [
    ["Линолеум", [0]],
    ["Ламинат", [0]],
    ["Ковролин", [0]],
    ["Плинтус напольный", [0]],
    ["Пороги", [0]],
    ["Подложки", [0]],
    ["Ковровые дорожки", [0]],
    ["Плитка ПВХ, виниловый ламинат", [0]],
  ]],
  ["Отделка стен и потолка", "ceiling-wall-decoration", "wall-decoration", [
    ["Обои", []], ["Стеновые панели", []], ["Плинтус потолочный", []],
    ["Углы к потолочному плинтусу", []], ["Потолочная плитка", []],
    ["Профили алюминиевые", []], ["Декоративные молдинги, багеты", []],
    ["Пленки самоклеящиеся", []],
  ]],
  ["Керамическая плитка", "ceramic-tile", "ceramic-tile", [
    ["Настенная плитка", []], ["Напольная плитка", []], ["Керамогранит", []],
    ["Декоративная плитка", []], ["Системы выравнивания плитки", []],
    ["Уголки и профили для плитки", []], ["Керамический плинтус", []], ["Мозаика", []],
  ]],
  ["Двери и окна", "doors-and-windows", "doors-windows", [
    ["Межкомнатные двери", []], ["Входные двери", []], ["Дверные коробки", []],
    ["Арки", []], ["Дверные наличники", []], ["Дверные доборы", []],
    ["Раздвижные двери", []], ["Скобяные изделия", []],
  ]],
  ["Лакокрасочные материалы", "paints-varnishes", "paints-varnishes", [
    ["Краски", []], ["Эмали", []], ["Грунтовки", []], ["Монтажные пены", []],
    ["Герметики", []], ["Клеи", []], ["Покрытия для дерева", []], ["Лаки", []],
  ]],
  ["Климат и отопление", "climate-and-heating", "climate", [
    ["Радиаторы отопления", []], ["Теплый пол", []], ["Электрические камины", []],
    ["Вентиляция", []], ["Тепловое оборудование", []], ["Котлы отопительные", []],
    ["Расширительные баки", []], ["Насосы циркуляционные", []],
  ]],
  ["Инструменты", "tools", "tools", [
    ["Электроинструмент", []], ["Расходные материалы", []], ["Малярный инструмент", []],
    ["Штукатурный инструмент", []], ["Шлифовальный инструмент", []],
    ["Измерительный инструмент", []], ["Шпатели", []], ["Спецодежда и средства защиты", []],
  ]],
  ["Крепеж и фурнитура", "fasteners-and-accessories", "fasteners", [
    ["Саморезы", []], ["Дюбель", []], ["Гвозди", []], ["Анкер", []],
    ["Болты", []], ["Гайки", []], ["Шуруп", []], ["Шайбы", []],
  ]],
  ["Освещение", "lighting", "lighting", [
    ["Лампы", []], ["Люстры", []], ["Потолочные светильники", []],
    ["Светодиодные светильники", []], ["Подвесные светильники", []],
    ["Светодиодные панели", []], ["Бра", []], ["Настольные лампы", []],
  ]],
  ["Электротовары", "electrical-goods", "electrical", [
    ["Розетки и выключатели", []], ["Кабели и комплектующие", []],
    ["Телекоммуникации", []], ["Счетчики электроэнергии", []],
    ["Автоматические выключатели", []], ["Электрические щитки", []],
    ["Тройники для розетки", []], ["Удлинители электрические", []],
  ]],
];

export function CatalogSection() {
  const [activeBrand, setActiveBrand] = useState(0);

  return (
    <section className="product-catalog st-block">
      <div className="container">
        <div className="product-catalog__block">
          <h2 className="hidden">Каталог товаров</h2>
          <ul className="product-catalog__btns">
            {CATALOG_BRANDS.map(([slug, name], index) => (
              <li key={slug}>
                <button
                  type="button"
                  data-name={slug}
                  className={`main-btn product-catalog__btn${index === activeBrand ? " _active" : ""}`}
                  onClick={() => setActiveBrand(index)}
                >
                  {name}
                </button>
              </li>
            ))}
          </ul>
          <div className="product-catalog__area">
            <div className="product-catalog__body">
              {CATALOG_ITEMS.map(([name, image, slug, subs]) => {
                const visible = subs.some(([, excluded]) => !excluded.includes(activeBrand));
                return (
                  <div
                    key={slug}
                    className={`product-catalog__item${visible ? "" : " _hidden"}`}
                  >
                    <dl className="product-catalog__item-column">
                      <dt className="product-catalog__item-header">
                        <span>{name}</span>
                        <LegacyPicture src={`/images/catalog-page/${image}.webp`} alt="" />
                      </dt>
                      <dd>
                        <ul className="product-catalog__item-list">
                          {subs.map(([subName, excluded]) => (
                            <li
                              key={subName}
                              className={`product-catalog__item-block${
                                excluded.includes(activeBrand) ? "" : " _active"
                              }`}
                            >
                              <Link href={`/category/${slug}`} className="product-catalog__item-link mod-hover">
                                {subName}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </dd>
                    </dl>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Категория (legacy category-page.html)                                      */
/* -------------------------------------------------------------------------- */

const LEGACY_PRODUCTS: { n: number; name: string; price: number }[] = [
  { n: 1, name: "Шпатлевка масляно-клеевая 3кг Л-С", price: 212 },
  { n: 2, name: "Штукатурка цементная толстослойная PLITONIT Т1+ 25 кг", price: 349 },
  { n: 3, name: "Штукатурка гипсовая Волма Слой, 5 кг", price: 229 },
  { n: 4, name: "Клей плиточный Дауэр Кварц Dauer Quartz 25кг", price: 490 },
  { n: 5, name: "Клей плиточный Dauer Maxi Дауэр Макси 25кг толстослойный", price: 470 },
  { n: 6, name: "Кнауф МП 75 штукатурка гипсовая МН 30кг", price: 380 },
  { n: 7, name: "Штукатурка гипсовая Основит Т-25 Гипсвэлл", price: 295 },
  { n: 8, name: "Затирка CERESIT CE33 (ЦЕРЕЗИТ СЕ33) розовая (2 кг)", price: 250 },
  { n: 9, name: "Основит PG 35 W (Т-35) Экосилк Шпатлевка гипсовая белая (20 кг)", price: 320 },
  { n: 10, name: "Клей гипсовый монтажный Knauf Перлфикс 30 кг", price: 425 },
  { n: 11, name: "Шпатлевка готовая финишная Sheetrock Danogips SuperFinish 17 л", price: 2200 },
  { n: 12, name: "Грунтовка Knauf Тифенгрунд морозостойкая 10 кг", price: 969 },
  { n: 13, name: "Штукатурка гипсовая Megapolimer Gips Machine application 30 кг", price: 315 },
  { n: 14, name: "Шпатлевка финишная полимерная Litokol Litofinish Fine белая 20 кг", price: 976 },
  { n: 15, name: "Штукатурка гипсовая Perfekta Гипстар серая 30 кг", price: 502 },
  { n: 16, name: "Штукатурка цементная высокопрочная Hands Socle PRO, 24 кг", price: 265 },
  { n: 17, name: "Смесь М-200 монтажно-кладочная, Baumax (50 кг)", price: 289 },
  { n: 18, name: "Клей плиточный (C0) BUILDER КП-500 25 кг.", price: 302 },
];

const FILTER_BRANDS = ["Braer", "Mstera", "Euroblock", "Гален", "ЛСР", "Decra"];
const FILTER_BRANDS_CHECKBOXES = [
  "Braer", "Mstera", "Euroblock", "Гален", "ЛСР", "Decra",
  "Braer", "Mstera", "Euroblock", "Гален",
];

const PROVIDERS = [
  ["akson", "Аксон"], ["aprogress", "A-progress.ru"], ["deshevostroy", "Дешево-Строй"],
  ["gdematerialy", "ГдеМатериал"], ["glavsnab", "ГлавСнаб"], ["germesgroup", "Гермес Групп"],
  ["marketstroy", "Маркет-Строй"], ["mosdobrostroy", "МосДоброСтрой"], ["saturn", "Сатурн"],
  ["remove3000", "Ремонт 3000"], ["rooffacade", "Roof&Facade"], ["stroitelniydvor", "Строительный двор"],
  ["skladomru", "Skladom.ru"], ["smartcomplect", "Smart Complect"], ["constructor", "Конструктор"],
];

const SORTS = ["Популярные", "Дешевле", "Дороже", "По алфавиту"];

export default function CategoryView({
  category,
  initialBrand,
  query,
}: {
  category: Category;
  initialBrand?: string;
  query?: string;
}) {
  const [minPrice, setMinPrice] = useState(1000);
  const [maxPrice, setMaxPrice] = useState(1000000);
  const [appliedMin, setAppliedMin] = useState(0);
  const [appliedMax, setAppliedMax] = useState(Number.MAX_SAFE_INTEGER);
  const brandIndex = brands.findIndex((brand) => brand.slug === initialBrand);
  const initialBrandName = brandIndex >= 0 ? FILTER_BRANDS[brandIndex % FILTER_BRANDS.length] : undefined;
  const [selectedBrands, setSelectedBrands] = useState<string[]>(initialBrandName ? [initialBrandName] : []);
  const [appliedBrands, setAppliedBrands] = useState<string[]>(initialBrandName ? [initialBrandName] : []);
  const [provider, setProvider] = useState("");
  const [selectOpen, setSelectOpen] = useState(false);
  const [sort, setSort] = useState(0);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const catalogProducts = useMemo<Product[]>(
    () =>
      LEGACY_PRODUCTS.map((item, index) => {
        const base = products[index % products.length];
        return {
          ...base,
          id: 2000 + index,
          slug: `product-${(index % products.length) + 1}`,
          name: item.name,
          price: item.price,
          oldPrice: undefined,
          image: `/images/temp/category-page/product-${item.n}.webp`,
          brand: FILTER_BRANDS[index % FILTER_BRANDS.length],
          inStock: true,
        };
      }),
    []
  );

  const filtered = useMemo(() => {
    let result = catalogProducts.filter(
      (item) => item.price >= appliedMin && item.price <= appliedMax
    );
    if (appliedBrands.length) result = result.filter((item) => appliedBrands.includes(item.brand));
    if (query) result = result.filter((item) => item.name.toLowerCase().includes(query.toLowerCase()));
    if (sort === 1) result = [...result].sort((a, b) => a.price - b.price);
    if (sort === 2) result = [...result].sort((a, b) => b.price - a.price);
    if (sort === 3) result = [...result].sort((a, b) => a.name.localeCompare(b.name, "ru"));
    return result;
  }, [catalogProducts, appliedMin, appliedMax, appliedBrands, query, sort]);

  const toggleBrand = (brand: string) =>
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((item) => item !== brand) : [...prev, brand]
    );

  const apply = () => {
    setAppliedMin(minPrice);
    setAppliedMax(maxPrice);
    setAppliedBrands(selectedBrands);
    setFiltersOpen(false);
  };

  const reset = () => {
    setMinPrice(1000);
    setMaxPrice(1000000);
    setAppliedMin(0);
    setAppliedMax(Number.MAX_SAFE_INTEGER);
    setSelectedBrands([]);
    setAppliedBrands([]);
    setProvider("");
    setSort(0);
  };

  const sliderLeft = Math.max(0, Math.min(100, (minPrice / 1000000) * 100));
  const sliderRight = Math.max(0, Math.min(100, (maxPrice / 1000000) * 100));

  const filterForm = (withId: boolean) => (
    <form
      action="#"
      name="category-form"
      {...(withId ? { id: "category-form" } : {})}
      className="category-filter__form"
      onSubmit={(event) => {
        event.preventDefault();
        apply();
      }}
    >
      <fieldset>
        <legend className="category-filter__name">Цена</legend>
        <div className="category-filter__double-slider double-slider">
          <div className="double-slider__val">
            <input
              className="double-slider__val-lower input"
              type="number"
              name="category-low-price"
              value={minPrice}
              onChange={(event) => setMinPrice(Number(event.target.value))}
              aria-label="минимальная стоимость"
            />
            <input
              className="double-slider__val-upper input"
              type="number"
              name="category-up-price"
              value={maxPrice}
              onChange={(event) => setMaxPrice(Number(event.target.value))}
              aria-label="Максимальная стоимость"
            />
          </div>
          <div className="double-slider__object">
            <div className="noUi-target noUi-horizontal">
              <div className="noUi-base">
                <div className="noUi-connects">
                  <div
                    className="noUi-connect"
                    style={{ left: `${sliderLeft}%`, width: `${sliderRight - sliderLeft}%` }}
                  />
                </div>
                <div className="noUi-origin" style={{ left: `${sliderLeft}%`, right: "auto" }}>
                  <div className="noUi-handle noUi-handle-lower" />
                </div>
                <div className="noUi-origin" style={{ left: `${sliderRight}%`, right: "auto" }}>
                  <div className="noUi-handle noUi-handle-upper" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </fieldset>
      <fieldset>
        <legend className="category-filter__name">Бренд</legend>
        <div className="category-filter__search-block search-input">
          <input type="text" className="search-input__field input" placeholder="Поиск" />
          <button type="submit" className="search-input__submit" aria-label="Найти">
            <svg><use href="/images/icons/icons.svg#search24" /></svg>
          </button>
        </div>
        <div className="category-filter__check-block">
          {FILTER_BRANDS_CHECKBOXES.map((brand, index) => (
            <label key={`${brand}-${index}`} className="category-filter__check check">
              <input
                className="check__input"
                type="checkbox"
                name={brand}
                checked={selectedBrands.includes(brand)}
                onChange={() => toggleBrand(brand)}
              />
              <span className="check__box" />
              <span className="check__name">{brand}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="category-filter__name">Поставщик</legend>
        <div className="category-filter__select custom-select">
          <button
            type="button"
            className={`custom-select__button input${selectOpen ? " _active" : ""}`}
            onClick={() => setSelectOpen((value) => !value)}
          >
            {PROVIDERS.find(([value]) => value === provider)?.[1] ?? "Аксон"}
          </button>
          <ul className={`custom-select__options${selectOpen ? " _active" : ""}`}>
            {PROVIDERS.map(([value, label]) => (
              <li
                key={value}
                className="custom-select__option"
                data-value={value}
                onClick={() => {
                  setProvider(value);
                  setSelectOpen(false);
                }}
              >
                {label}
              </li>
            ))}
          </ul>
          <input type="text" className="custom-select__input" name="provider" value={provider} readOnly />
        </div>
      </fieldset>
    </form>
  );

  const filterButtons = (
    <div className="category-section__form-btns">
      <button type="button" className="category-filter__submit main-btn main-btn--yellow" onClick={apply}>
        Применить
      </button>
      <button type="button" className="category-filter__reset main-btn" onClick={reset}>
        Сбросить
      </button>
    </div>
  );

  const title = category.slug === "building-materials" ? "Сухие смеси" : category.name;

  return (
    <>
      <div className="container">
        <Breadcrumbs
          items={[
            { label: "Каталог", href: "/catalog" },
            { label: category.slug === "building-materials" ? "Стройматериалы" : category.name },
            ...(category.slug === "building-materials" ? [{ label: title }] : []),
          ]}
          className="category-page__broadcrumbs"
        />
      </div>
      <section className="category-section st-block">
        <div className="container">
          <div className="category-section__inner">
            <h1 className="category-section__title page-title">{title}</h1>
            <div className="category-section__block">
              <button
                type="button"
                className="category-filter__open-btn main-btn main-btn--left-icon"
                onClick={() => setFiltersOpen(true)}
              >
                <svg><use href="/images/icons/icons.svg#filter24" /></svg>
                <span>Фильтры</span>
              </button>
              <aside className="category-section__aside category-filter _preload-hidden">
                <h2 className="category-filter__title">Фильтры</h2>
                {filterForm(true)}
                {filterButtons}
              </aside>
              <div className="category-section__body">
                <div className="category-section__body-btns">
                  {SORTS.map((label, index) => (
                    <button
                      type="button"
                      key={label}
                      className={`category-section__body-btn${sort === index ? " _active" : ""}`}
                      onClick={() => setSort(index)}
                    >
                      {label}
                    </button>
                  ))}
                </div>
                <div className="category-section__body-blocks">
                  <ul className="category-section__body-items">
                    {filtered.map((item) => (
                      <ProductCard key={item.id} product={item} />
                    ))}
                  </ul>
                  <div className="category-section__body-pagination page-pagination">
                    <ul className="page-pagination__list">
                      <li>
                        <a href="#" className="page-pagination__link main-btn _disabled" aria-label="Предыдущая страница">
                          <svg><use href="/images/icons/icons.svg#arrow-left24" /></svg>
                        </a>
                      </li>
                      {[1, 2, 3, 4, 5, 6, 7, 8].map((page) => (
                        <li key={page}>
                          <a href="#" className={`page-pagination__link main-btn${page === 1 ? " _active" : ""}`}>
                            {page}
                          </a>
                        </li>
                      ))}
                      <li>...</li>
                      <li>
                        <a href="#" className="page-pagination__link main-btn" aria-label="Следующая страница">
                          <svg><use href="/images/icons/icons.svg#arrow-right24" /></svg>
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className={`popup category-filter-popup${filtersOpen ? " _active" : ""}`}>
        <button
          type="button"
          className="popup__close js-popup-close"
          aria-label="Закрыть окно фильтров"
          onClick={() => setFiltersOpen(false)}
        />
        <div className="popup__table">
          <div className="popup__table-cell">
            <div className="popup__window filter-popup">
              <h2 className="category-filter__title">Фильтры</h2>
              {filterForm(false)}
              {filterButtons}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
