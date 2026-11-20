import Link from "next/link";

const links = [
  { label: "Личный кабинет", href: "/account" },
  { label: "Заказы", href: "/orders" },
  { label: "Корзина", href: "/cart" },
  { label: "Каталог", href: "/catalog" },
  { label: "Акции", href: "/catalog" },
  { label: "Бренды", href: "/brands" },
  { label: "Контакты", href: "/contacts" },
  { label: "Доставка", href: "/delivery" },
  { label: "Возврат", href: "/return" },
  { label: "Документация", href: "/documentation" },
];

export default function Footer() {
  return (
    <footer className="mt-auto bg-[#2f323a] text-white">
      <div className="container-page py-12">
        <div className="flex flex-col gap-10 md:flex-row md:justify-between">
          <div>
            <Link href="/" aria-label="Логотип">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/logo-white.svg" alt="Стройка" className="h-10 w-auto" />
            </Link>
            <address className="mt-6 not-italic text-sm text-white/70">
              <a href="mailto:info@stroykastore.ru" className="block text-base text-white hover:text-brand">
                info@stroykastore.ru
              </a>
              <span className="mt-2 block">Москва, ул. Камушкина 10</span>
              <a href="tel:+74951234567" className="mt-2 block hover:text-brand">+7 (495) 123-45-67</a>
            </address>
          </div>
          <ul className="grid grid-cols-2 gap-x-12 gap-y-3 sm:grid-cols-3">
            {links.map((link) => (
              <li key={link.label}>
                <Link href={link.href} className="text-sm text-white/70 transition-colors hover:text-brand">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-page flex flex-col items-center justify-between gap-4 py-5 text-xs text-white/50 sm:flex-row">
          <p>© СтройкаСтор</p>
          <div className="flex items-center gap-4">
            {["visa", "mastercard", "maestro", "mir"].map((name) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={name} src={`/images/icons/${name}.webp`} alt={name} className="h-6 w-auto opacity-80" />
            ))}
          </div>
          <p>Сделано в KRUGLOV STUDIO</p>
        </div>
      </div>
    </footer>
  );
}
