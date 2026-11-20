import type { Metadata } from "next";
import Link from "next/link";
import { User, Package, Heart, MapPin } from "lucide-react";
import { Breadcrumbs } from "@/components/ui";

export const metadata: Metadata = { title: "Личный кабинет" };

const fields = [
  { label: "Имя", name: "name", placeholder: "Иван", type: "text" },
  { label: "Фамилия", name: "surname", placeholder: "Иванов", type: "text" },
  { label: "Дата рождения", name: "date", placeholder: "", type: "date" },
  { label: "Телефон", name: "phone", placeholder: "+7 (999) 000-00-00", type: "tel" },
  { label: "E-mail", name: "email", placeholder: "mail@example.com", type: "email", full: true },
  { label: "Новый пароль", name: "password", placeholder: "••••••••", type: "password" },
  { label: "Подтверждение пароля", name: "confirm", placeholder: "••••••••", type: "password" },
];

const menu = [
  { label: "Личные данные", icon: User, href: "/account" },
  { label: "Мои заказы", icon: Package, href: "/orders" },
  { label: "Избранное", icon: Heart, href: "/catalog" },
  { label: "Адреса", icon: MapPin, href: "/contacts" },
];

export default function AccountPage() {
  return (
    <main>
      <div className="container-page">
        <Breadcrumbs items={[{ label: "Личный кабинет" }]} />
        <h1 className="page-title mb-6">Личный кабинет</h1>
      </div>
      <div className="container-page pb-14">
        <div className="grid gap-6 lg:grid-cols-[240px_minmax(0,1fr)]">
          <aside className="h-fit rounded border border-line bg-white p-2">
            {menu.map((item, i) => (
              <Link
                key={item.label}
                href={item.href}
                className={`flex items-center gap-3 rounded px-4 py-3 text-sm transition-colors ${
                  i === 0 ? "bg-brand/30 font-semibold" : "text-ink-soft hover:bg-surface"
                }`}
              >
                <item.icon className="size-5" /> {item.label}
              </Link>
            ))}
          </aside>

          <form className="rounded border border-line bg-white p-5 md:p-8" action="#">
            <h2 className="mb-6 text-xl font-bold">Личные данные</h2>
            <div className="grid gap-5 sm:grid-cols-2">
              {fields.map((field) => (
                <div key={field.name} className={field.full ? "sm:col-span-2" : ""}>
                  <label className="label" htmlFor={field.name}>{field.label}</label>
                  <input id={field.name} type={field.type} placeholder={field.placeholder} className="input" />
                </div>
              ))}
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              <button type="submit" className="btn-primary">Сохранить изменения</button>
              <Link href="/orders" className="btn-outline">Мои заказы</Link>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}
