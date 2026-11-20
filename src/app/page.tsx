import Link from "next/link";
import { ArrowRight, ShieldCheck, Truck, BadgePercent, Headphones } from "lucide-react";
import HeroSlider from "@/components/HeroSlider";
import ProductSlider from "@/components/ProductSlider";
import ReviewsSlider from "@/components/ReviewsSlider";
import { CategoryGrid, BrandGrid } from "@/components/CatalogGrid";
import ProductCard from "@/components/ProductCard";
import { SectionHeading } from "@/components/ui";
import { products } from "@/lib/data";

const benefits = [
  { icon: Truck, title: "Быстрая доставка", text: "Доставим от 1 дня по Москве и области" },
  { icon: BadgePercent, title: "Выгодные цены", text: "Акции и скидки для постоянных клиентов" },
  { icon: ShieldCheck, title: "Гарантия качества", text: "Только оригинальная продукция" },
  { icon: Headphones, title: "Поддержка 24/7", text: "Поможем с выбором в любое время" },
];

export default function HomePage() {
  const promoProducts = products.filter((p) => p.badge === "sale" || p.oldPrice).slice(0, 4);

  return (
    <main>
      <HeroSlider />

      <div className="container-page grid grid-cols-2 gap-4 py-8 lg:grid-cols-4">
        {benefits.map(({ icon: Icon, title, text }) => (
          <div key={title} className="flex items-start gap-3">
            <div className="flex size-11 shrink-0 items-center justify-center rounded bg-brand/30">
              <Icon className="size-5" />
            </div>
            <div>
              <p className="text-sm font-semibold">{title}</p>
              <p className="mt-0.5 text-xs leading-relaxed text-muted">{text}</p>
            </div>
          </div>
        ))}
      </div>

      <section className="bg-surface py-8 md:py-12">
        <div className="container-page">
          <SectionHeading title="Акции и специальные предложения" href="/catalog" linkLabel="Все акции" />
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {promoProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <CategoryGrid />

      <ProductSlider title="Популярные товары" products={products.slice(0, 10)} href="/catalog" className="bg-surface" />

      <BrandGrid limit={12} />

      <ReviewsSlider />

      <section className="relative overflow-hidden py-12 md:py-16">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/index/about-us-bg.webp" alt="" className="absolute inset-0 size-full object-cover opacity-10" />
        <div className="container-page relative">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <h2 className="section-title">СтройкаСтор — всё для вашего ремонта</h2>
              <p className="mt-4 text-sm leading-relaxed text-ink-soft md:text-base">
                Мы собрали более 5000 товаров от проверенных производителей: от строительных смесей
                до отделочных материалов и инструментов. Помогаем профессионалам и частным мастерам
                строить и ремонтировать с уверенностью.
              </p>
            </div>
            <Link href="/contacts" className="btn-primary shrink-0">
              Связаться с нами <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
