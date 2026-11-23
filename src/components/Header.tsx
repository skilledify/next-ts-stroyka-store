"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { cn } from "@/lib/utils";
import { useCart } from "@/store/cart";
import LegacyPicture from "./LegacyPicture";

/** Иконка из legacy-спрайта (assets/img/icons/icons.svg -> /images/icons/icons.svg). */
function Icon({ id, className }: { id: string; className?: string }) {
  return (
    <svg className={className}>
      <use href={`/images/icons/icons.svg#${id}`} />
    </svg>
  );
}

const topLinks = [
  { label: "Бренды", href: "/brands", className: "menu-top__item menu-top__item--brands" },
  { label: "Доставка", href: "/delivery", className: "menu-top__item" },
  { label: "Возврат", href: "/return", className: "menu-top__item" },
  { label: "Документация", href: "/documentation", className: "menu-top__item menu-top__item--documentation" },
  { label: "Контакты", href: "/contacts", className: "menu-top__item" },
];

const bottomLinks = [
  { label: "Акции", href: "/catalog" },
  { label: "Строительные материалы", href: "/category/building-materials" },
  { label: "Керамическая плитка", href: "/category/ceramic-tile" },
  { label: "Краски", href: "/category/paints-varnishes" },
  { label: "Сантехника", href: "/category/plumbing" },
  { label: "Напольные покрытия", href: "/category/floor-coverings" },
  { label: "Инструменты", href: "/category/tools" },
  { label: "Обои", href: "/category/wall-decoration" },
  { label: "Окна", href: "/category/doors-windows" },
];

const cities = [
  "Москва",
  "Екатеринбург",
  "Челябинск",
  "Уфа",
  "Воронеж",
  "Санкт-Петербург",
  "Казань",
  "Самара",
  "Омск",
  "Пермь",
  "Новосибирск",
  "Нижний Новгород",
  "Ростов-на-Дону",
  "Красноярск",
  "Волгоград",
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cityOpen, setCityOpen] = useState(false);
  const [enterOpen, setEnterOpen] = useState(false);
  const [registrationOpen, setRegistrationOpen] = useState(false);
  const [addBasketOpen, setAddBasketOpen] = useState(false);
  const [payErrorOpen, setPayErrorOpen] = useState(false);
  const [thanksOpen, setThanksOpen] = useState(false);
  const [city, setCity] = useState("Москва");
  const [cityQuery, setCityQuery] = useState("");
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);
  const [fixed, setFixed] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);
  const middleRef = useRef<HTMLDivElement | null>(null);

  const items = useCart((state) => state.items);
  const lastAdded = useCart((state) => state.lastAdded);
  const [mounted, setMounted] = useState(false);
  const cartCount = items.reduce((sum, item) => sum + item.quantity, 0);

  // Корзина восстанавливается из localStorage только на клиенте.
  useEffect(() => setMounted(true), []);

  // Каждое добавление товара открывает popup с этим товаром.
  useEffect(() => {
    if (lastAdded) setAddBasketOpen(true);
  }, [lastAdded]);

  // Resize-поведение legacy: до 900px поиск уезжает в header__adaptive-search,
  // до 650px элементы шапки собираются в мобильное меню.
  useEffect(() => {
    const mq650 = window.matchMedia("(max-width: 650px)");
    const mq900 = window.matchMedia("(max-width: 900px)");
    const update = () => {
      setIsMobile(mq650.matches);
      setIsTablet(mq900.matches);
    };
    update();
    mq650.addEventListener("change", update);
    mq900.addEventListener("change", update);
    return () => {
      mq650.removeEventListener("change", update);
      mq900.removeEventListener("change", update);
    };
  }, []);

  // Липкая средняя часть шапки (.header__middle._fixed) как в legacy main.js.
  useEffect(() => {
    const onScroll = () => {
      const header = headerRef.current;
      const middle = middleRef.current;
      if (!header || !middle) return;

      if (window.matchMedia("(max-width: 650px)").matches) {
        setFixed(false);
        header.style.removeProperty("margin-top");
        return;
      }

      const middleTop = middle.getBoundingClientRect().top;
      const headerTop = header.getBoundingClientRect().top;
      const headerTopEl = header.querySelector<HTMLElement>(".header__top");
      const middleHeight = middle.clientHeight;
      const topHeight = headerTopEl?.clientHeight ?? 0;

      if (middleTop < 0) {
        setFixed(true);
        header.style.marginTop = `${middleHeight}px`;
      } else if (headerTop > middleHeight - topHeight) {
        setFixed(false);
        header.style.removeProperty("margin-top");
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const anyPopupOpen =
    cityOpen || enterOpen || registrationOpen || addBasketOpen || payErrorOpen || thanksOpen;

  useEffect(() => {
    document.body.classList.toggle("_active-popup", anyPopupOpen);
    document.body.classList.toggle("_no-scroll", menuOpen);
    return () => {
      document.body.classList.remove("_active-popup", "_no-scroll");
    };
  }, [anyPopupOpen, menuOpen]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setCityOpen(false);
        setEnterOpen(false);
        setRegistrationOpen(false);
        setAddBasketOpen(false);
        setPayErrorOpen(false);
        setThanksOpen(false);
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  // Закрытие по клику вне окна — поведение js-popup-area из legacy.
  const closeOnOutsideClick = (event: MouseEvent<HTMLDivElement>, close: () => void) => {
    if (event.target === event.currentTarget) close();
  };

  const cityButton = (
    <div className="header-top__choice-city choice-city">
      <button type="button" className="choice-city__btn" onClick={() => setCityOpen(true)}>
        <Icon id="map-marker20" className="choice-city__btn-icon" />
        <span>{city}</span>
      </button>
    </div>
  );

  const topMenu = (
    <nav className="header-top__menu menu-top">
      <ul className="menu-top__list">
        {topLinks.map((link) => (
          <li key={link.href} className={link.className}>
            <Link href={link.href} className="menu-top__link" onClick={closeMenu}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );

  const topLinksList = (
    <ul className="menu-top__list">
      {topLinks.map((link) => (
        <li key={link.href} className={link.className}>
          <Link href={link.href} className="menu-top__link" onClick={closeMenu}>
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );

  const bottomLinksList = (
    <ul className="menu-bottom__list">
      {bottomLinks.map((link) => (
        <li key={link.href} className="menu-bottom__item">
          <Link href={link.href} onClick={closeMenu}>
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );

  const searchForm = (
    <form action="/catalog" method="get" className="header-middle__form search-form" role="search">
      <div className="search-form__input-wrapper search-input">
        <input
          type="text"
          name="q"
          className="search-input__field input"
          placeholder="Поиск"
          aria-label="Поиск товаров"
        />
        <button type="submit" className="search-input__submit" aria-label="Найти">
          <Icon id="search24" />
        </button>
      </div>
    </form>
  );

  const catalogLink = (
    <Link
      href="/catalog"
      className="header-middle__link catalog-link main-btn main-btn--yellow main-btn--left-icon"
      onClick={closeMenu}
    >
      <Icon id="menu24" />
      <span>Каталог</span>
    </Link>
  );

  const profileLink = (
    <Link
      href="#"
      className="menu-middle__link menu-middle__link--profile"
      onClick={(event) => {
        event.preventDefault();
        closeMenu();
        setEnterOpen(true);
      }}
    >
      <Icon id="user24" />
      <span>Профиль</span>
    </Link>
  );

  const ordersLink = (
    <Link href="/orders" className="menu-middle__link menu-middle__link--orders" onClick={closeMenu}>
      <Icon id="order24" />
      <span>Заказы</span>
    </Link>
  );

  const basketLink = (
    <Link href="/cart" className="menu-middle__link menu-middle__link--basket" aria-label="Корзина покупок" onClick={closeMenu}>
      <span className="basket-icon">
        <Icon id="basket24" />
        {mounted && cartCount > 0 && <span className="basket-count">{cartCount}</span>}
      </span>
      <span>Корзина</span>
    </Link>
  );

  const filteredCities = cities.filter((item) =>
    item.toLowerCase().includes(cityQuery.trim().toLowerCase())
  );
  const addedPrice = lastAdded
    ? new Intl.NumberFormat("ru-RU").format(lastAdded.product.price)
    : "";

  return (
    <>
      <header className="header" ref={headerRef}>
        <div className={cn("header__adaptive-menu mobile-menu", menuOpen && "_active")}>
          <div className="container">
            <div className="mobile-menu__inner">
              {isMobile && (
                <nav className="header-top__menu menu-top">
                  {catalogLink}
                  {profileLink}
                  {ordersLink}
                  {cityButton}
                  {bottomLinksList}
                  {topLinksList}
                </nav>
              )}
            </div>
          </div>
        </div>

        <div className="header__top header-top">
          <div className="container">
            <div className="header-top__row">
              {!isMobile && cityButton}
              {!isMobile && topMenu}
            </div>
          </div>
        </div>

        <div className={cn("header__middle header-middle", fixed && "_fixed")} ref={middleRef}>
          <div className="container">
            <div className="header-middle__row">
              <button
                type="button"
                className={cn("header-middle__row-btn burger-btn", menuOpen && "_active")}
                aria-label="Меню"
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen((value) => !value)}
              >
                <span />
                <span />
                <span />
              </button>
              <Link href="/" className="logo" onClick={closeMenu}>
                <img src="/images/logo.svg" alt="Логотип" />
              </Link>
              <div className="header-middle__column">
                {!isTablet && searchForm}
                {!isMobile && catalogLink}
                {!isMobile && profileLink}
                {!isMobile && ordersLink}
                {basketLink}
              </div>
            </div>
          </div>
        </div>

        <div className="header__bottom header-bottom">
          <div className="container">
            {!isMobile && <div className="header-bottom__menu menu-bottom">{bottomLinksList}</div>}
          </div>
        </div>

        <div className="header__adaptive-search js-scroll-padding">
          <div className="container">
            <div className="header__adaptive-search-inner">{isTablet && searchForm}</div>
          </div>
        </div>
      </header>

      <div className={cn("popup choice-city-popup js-popup", cityOpen && "_active")}>
        <div className="popup__table" role="complementary">
          <div
            className="popup__table-cell js-popup-area"
            onClick={(event) => {
              if (event.target === event.currentTarget) setCityOpen(false);
            }}
          >
            <div className="popup__window city-popup">
              <p className="city-popup__title popup-title main-title">Выберите ваш город</p>
              <form
                className="city-popup__form"
                onSubmit={(event) => {
                  event.preventDefault();
                }}
              >
                <div className="city-popup__form-input search-input">
                  <input
                    type="text"
                    className="search-input__field input"
                    placeholder="Поиск"
                    name="select-city"
                    value={cityQuery}
                    onChange={(event) => setCityQuery(event.target.value)}
                  />
                  <button type="submit" className="search-input__submit" aria-label="Найти">
                    <Icon id="search24" />
                  </button>
                </div>
              </form>
              <ul className="city-popup__list">
                {filteredCities.map((item) => (
                  <li key={item}>
                    <Link
                      href={`?city=${encodeURIComponent(item)}`}
                      className="mod-hover"
                      title={item}
                      onClick={(event) => {
                        event.preventDefault();
                        setCity(item);
                        setCityOpen(false);
                        setCityQuery("");
                      }}
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <button
          type="button"
          className="popup__close js-popup-close"
          aria-label="Закрыть окно выбора города"
          onClick={() => setCityOpen(false)}
        />
      </div>

      <div className={cn("popup enter-site-popup js-popup", enterOpen && "_active")}>
        <div className="popup__table" role="complementary">
          <div
            className="popup__table-cell js-popup-area"
            onClick={(event) => closeOnOutsideClick(event, () => setEnterOpen(false))}
          >
            <div className="popup__window enter-popup">
              <p className="enter-popup__title popup-title main-title">Вход</p>
              <form
                className="enter-popup__form js-form-valid"
                id="enter-form"
                action="#"
                onSubmit={(event) => event.preventDefault()}
              >
                <div className="enter-popup__input-block input-block">
                  <label htmlFor="enter-email" className="enter-popup__input-label label">
                    E-mail
                  </label>
                  <input
                    type="email"
                    id="enter-email"
                    className="enter-popup__input input js-form-valid-input"
                    placeholder="youmail@mail.com"
                    name="enter-email"
                    autoComplete="on"
                    required
                  />
                </div>
                <div className="enter-popup__input-block input-block">
                  <label htmlFor="enter-pass" className="enter-popup__input-label label">
                    Пароль
                  </label>
                  <input
                    type="password"
                    id="enter-pass"
                    className="enter-popup__input input js-form-valid-input"
                    placeholder="****************"
                    name="enter-pass"
                    required
                  />
                </div>
                <Link
                  href="#"
                  className="enter-popup__link link"
                  onClick={(event) => event.preventDefault()}
                >
                  Забыли пароль?
                </Link>
                <button
                  type="submit"
                  className="enter-popup__btn main-btn main-btn--yellow js-form-valid-submit"
                >
                  Войти
                </button>
              </form>
              <button
                type="button"
                className="enter-popup__btn main-btn js-open-popup-btn"
                data-popup-name="registration-site-popup"
                onClick={() => {
                  setEnterOpen(false);
                  setRegistrationOpen(true);
                }}
              >
                Создать учетную запись
              </button>
            </div>
          </div>
        </div>
        <button
          type="button"
          className="popup__close js-popup-close"
          aria-label="Закрыть окно входа"
          onClick={() => setEnterOpen(false)}
        />
      </div>

      <div className={cn("popup registration-site-popup js-popup", registrationOpen && "_active")}>
        <div className="popup__table" role="complementary">
          <div
            className="popup__table-cell js-popup-area"
            onClick={(event) => closeOnOutsideClick(event, () => setRegistrationOpen(false))}
          >
            <div className="popup__window registration-popup">
              <p className="registration-popup__title popup-title main-title">Регистрация</p>
              <form
                className="registration-popup__form js-form-valid"
                id="registration-form"
                action="#"
                onSubmit={(event) => event.preventDefault()}
              >
                <div className="registration-popup__grid">
                  <div className="registration-popup__input-block input-block">
                    <label htmlFor="registration-name" className="registration-popup__input-label label">
                      Имя
                    </label>
                    <input
                      type="text"
                      name="registration-name"
                      id="registration-name"
                      className="registration-popup__input input js-form-valid-input"
                      placeholder="Богдан"
                      autoComplete="on"
                      required
                    />
                  </div>
                  <div className="registration-popup__input-block input-block">
                    <label htmlFor="registration-email" className="registration-popup__input-label label">
                      E-mail
                    </label>
                    <input
                      type="email"
                      name="registration-email"
                      id="registration-email"
                      className="registration-popup__input input js-form-valid-input"
                      placeholder="youmail@mail.com"
                      autoComplete="on"
                      required
                    />
                  </div>
                  <div className="registration-popup__input-block input-block">
                    <label htmlFor="registration-pass" className="registration-popup__input-label label">
                      Пароль
                    </label>
                    <input
                      type="password"
                      name="registration-pass"
                      id="registration-pass"
                      className="registration-popup__input input js-form-valid-pass"
                      placeholder="****************"
                      required
                    />
                  </div>
                  <div className="registration-popup__input-block input-block">
                    <label htmlFor="confirm-pass" className="registration-popup__input-label label">
                      Подтверждение пароля
                    </label>
                    <input
                      type="password"
                      name="confirm-pass"
                      id="confirm-pass"
                      className="registration-popup__input input js-form-valid-confirm-pass"
                      placeholder="****************"
                      required
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="registration-popup__btn main-btn main-btn--yellow js-form-valid-submit"
                >
                  Войти
                </button>
              </form>
            </div>
          </div>
        </div>
        <button
          type="button"
          className="popup__close js-popup-close"
          aria-label="Закрыть окно регистрации"
          onClick={() => setRegistrationOpen(false)}
        />
      </div>

      <div className={cn("popup add-basket-site-popup js-popup", addBasketOpen && "_active")}>
        <div className="popup__table" role="complementary">
          <div
            className="popup__table-cell js-popup-area"
            onClick={(event) => closeOnOutsideClick(event, () => setAddBasketOpen(false))}
          >
            <div className="popup__window add-basket-popup">
              <p className="add-basket-popup__title popup-title main-title">Товар добавлен в корзину</p>
              <div className="add-basket-popup__grid">
                {lastAdded && (
                  <section className="add-basket-popup__item horizontal-product">
                    <div className="horizontal-product__img-block">
                      <LegacyPicture
                        src={lastAdded.product.image}
                        alt={`${lastAdded.product.name} - изображение`}
                      />
                    </div>
                    <h4 className="horizontal-product__name">{lastAdded.product.name}</h4>
                    <div className="horizontal-product__price currency">{addedPrice}</div>
                    <div className="horizontal-product__quantity">
                      {lastAdded.quantity} {lastAdded.product.unit}
                    </div>
                  </section>
                )}
              </div>
              <div className="add-basket-popup__btns-block">
                <Link
                  href="/cart"
                  className="add-basket-popup__link main-btn main-btn--yellow"
                  onClick={() => setAddBasketOpen(false)}
                >
                  Перейти в корзину
                </Link>
                <Link
                  href="#"
                  className="add-basket-popup__link main-btn"
                  onClick={(event) => {
                    event.preventDefault();
                    setAddBasketOpen(false);
                  }}
                >
                  Продолжить покупки
                </Link>
              </div>
            </div>
          </div>
        </div>
        <button
          type="button"
          className="popup__close js-popup-close"
          aria-label="Закрыть окно"
          onClick={() => setAddBasketOpen(false)}
        />
      </div>

      <div className={cn("popup pay-error-site-popup js-popup", payErrorOpen && "_active")}>
        <div className="popup__table" role="complementary">
          <div
            className="popup__table-cell js-popup-area"
            onClick={(event) => closeOnOutsideClick(event, () => setPayErrorOpen(false))}
          >
            <div className="popup__window message-popup">
              <p className="message-popup__title popup-title main-title">Ошибка</p>
              <p className="popup__text">Проблема с оплатой. Обратитесь за помощью к менеджеру</p>
              <Link
                href="#"
                className="popup__link main-btn main-btn--yellow"
                onClick={(event) => {
                  event.preventDefault();
                  setPayErrorOpen(false);
                }}
              >
                Вернуться в магазин
              </Link>
            </div>
          </div>
        </div>
        <button
          type="button"
          className="popup__close js-popup-close"
          aria-label="Закрыть окно ошибки"
          onClick={() => setPayErrorOpen(false)}
        />
      </div>

      <div className={cn("popup thanks-site-popup js-popup", thanksOpen && "_active")}>
        <div className="popup__table" role="complementary">
          <div
            className="popup__table-cell js-popup-area"
            onClick={(event) => closeOnOutsideClick(event, () => setThanksOpen(false))}
          >
            <div className="popup__window message-popup">
              <p className="message-popup__title popup-title main-title">Спасибо за заказ!</p>
              <p className="popup__text">Скоро с Вами свяжется наш менеджер!</p>
              <Link
                href="#"
                className="popup__link main-btn main-btn--yellow"
                onClick={(event) => {
                  event.preventDefault();
                  setThanksOpen(false);
                }}
              >
                Вернуться в магазин
              </Link>
            </div>
          </div>
        </div>
        <button
          type="button"
          className="popup__close js-popup-close"
          aria-label="Закрыть окно"
          onClick={() => setThanksOpen(false)}
        />
      </div>
    </>
  );
}
