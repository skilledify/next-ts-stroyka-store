import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Breadcrumbs } from "@/components/ui";
import { ContactForm } from "@/components/Forms";

export const metadata: Metadata = { title: "Контакты" };

const contacts = [
  { icon: MapPin, label: "Адрес", value: "Москва, ул. Камушкина 10" },
  { icon: Phone, label: "Телефон", value: "+7 (495) 123-45-67" },
  { icon: Mail, label: "E-mail", value: "info@stroykastore.ru" },
  { icon: Clock, label: "Режим работы", value: "Пн–Пт 9:00–18:00, Сб 10:00–16:00" },
];

export default function ContactsPage() {
  return (
    <main>
      <div className="container-page">
        <Breadcrumbs items={[{ label: "Контакты" }]} />
        <h1 className="page-title mb-6">Контакты</h1>
      </div>

      <section className="relative h-[320px] overflow-hidden bg-surface md:h-[420px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/temp/contacts-page/map.webp" alt="Карта" className="size-full object-cover" />
        <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-full flex-col items-center">
          <div className="rounded bg-brand px-3 py-1.5 text-xs font-bold shadow-lg">СтройкаСтор</div>
          <div className="size-3 rotate-45 bg-brand" />
          <MapPin className="mt-1 size-8 fill-ink text-white drop-shadow" />
        </div>
      </section>

      <div className="container-page py-10">
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <h2 className="section-title mb-6">Наши контакты</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {contacts.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex gap-3 rounded border border-line bg-white p-4">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded bg-brand/30"><Icon className="size-5" /></div>
                  <div>
                    <p className="text-xs text-muted">{label}</p>
                    <p className="mt-1 text-sm font-medium">{value}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-6 text-sm leading-relaxed text-ink-soft">
              СтройкаСтор — интернет-магазин строительных материалов и товаров для ремонта.
              Мы работаем с 2012 года и за это время помогли тысячам клиентов обустроить свои дома.
              Наши менеджеры всегда готовы помочь с выбором и ответить на ваши вопросы.
            </p>
          </div>
          <div>
            <h2 className="section-title mb-6">Написать нам</h2>
            <ContactForm />
          </div>
        </div>
      </div>
    </main>
  );
}
