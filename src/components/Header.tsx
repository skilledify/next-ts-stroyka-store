"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  ChevronRight,
  MapPin,
  Package,
  Search,
  ShoppingBasket,
  User,
  X,
  LayoutGrid,
} from "lucide-react";
import { categories } from "@/lib/data";
import { useCart } from "@/store/cart";

const topLinks = [
  { label: "Бренды", href: "/brands" },
  { label: "Доставка", href: "/delivery" },
  { label: "Возврат", href: "/return" },
  { label: "Документация", href: "/documentation" },
  { label: "Контакты", href: "/contacts" },
];

const navLinks = [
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

const cities = ["Москва", "Санкт-Петербург", "Казань", "Екатеринбург", "Новосибирск"];

export default function Header() {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [cityOpen, setCityOpen] = useState(false);
  const [city, setCity] = useState("Москва");
  const [scrolled, setScrolled] = useState(false);
  const [query, setQuery] = useState("");
  const [mounted, setMounted] = useState(false);
  const count = useCart((state) => state.items.reduce((sum, item) => sum + item.quantity, 0));

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen || cityOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen, cityOpen]);

  return (
    <header className="relative z-50">
      {/* Top bar */}
      <div className="hidden border-b border-line bg-surface md:block">
        <div className="container-page flex h-10 items-center justify-between">
          <button
            onClick={() => setCityOpen(true)}
            className="flex items-center gap-1.5 text-sm text-ink-soft transition-colors hover:text-ink"
          >
            <MapPin className="size-4" />
            <span>{city}</span>
          </button>
          <nav className="flex items-center gap-6">
            {topLinks.map((link) => (
              <Link key={link.href} href={link.href} className="text-sm link">
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      {/* Middle bar */}
      <div className={`bg-white ${scrolled ? "sticky top-0 shadow-md" : ""} z-40`}>
        <div className="container-page flex h-[74px] items-center gap-4">
          <button
            aria-label="Открыть меню"
            onClick={() => setMenuOpen(true)}
            className="flex size-10 shrink-0 flex-col items-center justify-center gap-1.5 rounded border border-line lg:hidden"
          >
            <span className="h-0.5 w-5 bg-ink" />
            <span className="h-0.5 w-5 bg-ink" />
            <span className="h-0.5 w-5 bg-ink" />
          </button>

          <Link href="/" className="shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/logo.svg" alt="Стройка" className="h-9 w-auto" />
          </Link>

          <div className="ml-auto flex flex-1 items-center justify-end gap-3 md:gap-4">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                router.push(`/category/building-materials?q=${encodeURIComponent(query)}`);
              }}
              className="relative hidden max-w-[360px] flex-1 md:block"
            >
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Поиск"
                className="input h-11 pr-12"
                aria-label="Поиск товаров"
              />
              <button
                type="submit"
                aria-label="Найти"
                className="absolute right-1 top-1 flex size-9 items-center justify-center rounded bg-brand text-ink transition-colors hover:bg-brand-dark"
              >
                <Search className="size-4" />
              </button>
            </form>

            <Link
              href="/catalog"
              className="btn-primary hidden h-11 lg:inline-flex"
            >
              <LayoutGrid className="size-5" />
              <span>Каталог</span>
            </Link>

            <Link href="/account" className="hidden flex-col items-center gap-0.5 text-xs text-ink-soft transition-colors hover:text-ink sm:flex">
              <User className="size-6" />
              <span>Профиль</span>
            </Link>
            <Link href="/orders" className="hidden flex-col items-center gap-0.5 text-xs text-ink-soft transition-colors hover:text-ink sm:flex">
              <Package className="size-6" />
              <span>Заказы</span>
            </Link>
            <Link href="/cart" className="relative flex flex-col items-center gap-0.5 text-xs text-ink-soft transition-colors hover:text-ink">
              <ShoppingBasket className="size-6" />
              <span className="hidden sm:inline">Корзина</span>
              {mounted && count > 0 && (
                <span className="absolute -right-2 -top-2 flex size-5 items-center justify-center rounded-full bg-brand text-[10px] font-bold text-ink">
                  {count}
                </span>
              )}
            </Link>
          </div>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            router.push(`/category/building-materials?q=${encodeURIComponent(query)}`);
          }}
          className="container-page pb-3 md:hidden"
        >
          <div className="relative">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Поиск"
              className="input h-11 pr-12"
            />
            <button type="submit" aria-label="Найти" className="absolute right-1 top-1 flex size-9 items-center justify-center rounded bg-brand">
              <Search className="size-4" />
            </button>
          </div>
        </form>
      </div>

      {/* Category bar */}
      <div className="hidden border-y border-line bg-white lg:block">
        <div className="container-page">
          <nav className="flex items-center justify-between gap-4">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="py-3.5 text-sm font-medium whitespace-nowrap text-ink-soft transition-colors hover:text-ink">
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-[100] lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setMenuOpen(false)} />
          <div className="absolute inset-y-0 left-0 flex w-[300px] max-w-[85vw] flex-col bg-white">
            <div className="flex items-center justify-between border-b border-line p-4">
              <Link href="/" onClick={() => setMenuOpen(false)}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/logo.svg" alt="Стройка" className="h-8" />
              </Link>
              <button aria-label=" Закрыть" onClick={() => setMenuOpen(false)}>
                <X className="size-6" />
              </button>
            </div>
            <button
              onClick={() => setCityOpen(true)}
              className="flex items-center gap-2 border-b border-line px-4 py-3 text-sm text-ink-soft"
            >
              <MapPin className="size-4" /> {city}
            </button>
            <div className="flex-1 overflow-y-auto p-4">
              <p className="mb-3 text-xs font-bold uppercase tracking-wide text-muted">Каталог</p>
              <div className="flex flex-col gap-1">
                {categories.map((cat) => (
                  <Link
                    key={cat.slug}
                    href={`/category/${cat.slug}`}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center justify-between rounded px-2 py-2 text-sm text-ink-soft hover:bg-surface"
                  >
                    {cat.name}
                    <ChevronRight className="size-4" />
                  </Link>
                ))}
              </div>
              <p className="mb-3 mt-6 text-xs font-bold uppercase tracking-wide text-muted">Информация</p>
              <div className="flex flex-col gap-1">
                {topLinks.map((link) => (
                  <Link key={link.href} href={link.href} onClick={() => setMenuOpen(false)} className="rounded px-2 py-2 text-sm text-ink-soft hover:bg-surface">
                    {link.label}
                  </Link>
                ))}
                <Link href="/account" onClick={() => setMenuOpen(false)} className="rounded px-2 py-2 text-sm text-ink-soft hover:bg-surface">Личный кабинет</Link>
                <Link href="/orders" onClick={() => setMenuOpen(false)} className="rounded px-2 py-2 text-sm text-ink-soft hover:bg-surface">Мои заказы</Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* City popup */}
      {cityOpen && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => setCityOpen(false)} />
          <div className="relative w-full max-w-md rounded-lg bg-white p-6 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-xl font-bold">Выберите город</h3>
              <button aria-label="Закрыть" onClick={() => setCityOpen(false)}>
                <X className="size-5" />
              </button>
            </div>
            <p className="mb-4 text-sm text-muted">От города зависят сроки доставки и наличие товаров.</p>
            <div className="grid grid-cols-2 gap-2">
              {cities.map((item) => (
                <button
                  key={item}
                  onClick={() => {
                    setCity(item);
                    setCityOpen(false);
                  }}
                  className={`rounded border px-4 py-3 text-left text-sm transition-colors ${
                    city === item ? "border-brand-dark bg-brand/20 font-semibold" : "border-line hover:border-ink"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
