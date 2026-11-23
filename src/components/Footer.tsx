import Link from "next/link";
import LegacyPicture from "./LegacyPicture";

const links = [
  { label: "Личный кабинет", href: "/account" },
  { label: "Заказы", href: "/orders" },
  { label: "Избранное", href: "/account" },
  { label: "Корзина", href: "/cart" },
  { label: "Каталог", href: "/catalog" },
  { label: "Акции", href: "/catalog" },
  { label: "Бренды", href: "/brands" },
  { label: "Контакты", href: "/contacts" },
  { label: "Стать продавцом", href: "/contacts" },
  { label: "Доставка", href: "/delivery" },
  { label: "Возврат", href: "/return" },
  { label: "Документация", href: "/documentation" },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__col">
            <Link href="/" className="footer__logo" aria-label="Логотип">
              <img src="/images/logo-white.svg" alt="Логотип" className="footer__logo-img" />
            </Link>
            <address className="footer__address">
              <a href="mailto:info@stroykastore.ru" className="footer__email">
                info@stroykastore.ru
              </a>
              <span className="footer__address-text">Москва, ул. Камушкина 10</span>
            </address>
          </div>
          <div className="footer__col">
            <ul className="footer__list">
              {links.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="mod-hover">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="footer__bottom">
          <p className="footer__copy">© СтройкаСтор</p>
          <div className="footer__pay">
            <LegacyPicture
              src="/images/icons/visa.webp"
              alt="Виза"
              imgClassName="visa"
              imgProps={{ src: "/images/icons/visa.png" }}
            />
            <LegacyPicture
              src="/images/icons/mastercard.webp"
              alt="Мастеркард"
              imgClassName="mastercard"
              imgProps={{ src: "/images/icons/mastercard.png" }}
            />
            <LegacyPicture
              src="/images/icons/maestro.webp"
              alt="Маэстро"
              imgClassName="maestro"
              imgProps={{ src: "/images/icons/maestro.png" }}
            />
            <LegacyPicture
              src="/images/icons/mir.webp"
              alt="Мир"
              imgClassName="mir"
              imgProps={{ src: "/images/icons/mir.png" }}
            />
          </div>
          <p className="footer__author">Cделано в KRUGLOV STUDIO</p>
        </div>
      </div>
    </footer>
  );
}
