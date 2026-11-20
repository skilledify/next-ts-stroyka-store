import Link from "next/link";
import { categories, brands } from "@/lib/data";
import { SectionHeading } from "./ui";

export function CategoryGrid({ limit, showHeading = true }: { limit?: number; showHeading?: boolean }) {
  const items = limit ? categories.slice(0, limit) : categories;
  return (
    <section className="py-8 md:py-12">
      <div className="container-page">
        {showHeading && <SectionHeading title="Популярные категории" href="/catalog" />}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {items.map((cat) => (
            <Link
              key={cat.slug}
              href={`/category/${cat.slug}`}
              className="group flex flex-col overflow-hidden rounded border border-line bg-white transition-shadow hover:shadow-md"
            >
              <div className="flex aspect-[4/3] items-center justify-center overflow-hidden bg-surface p-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="size-full object-contain transition-transform duration-300 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between gap-1 p-3">
                <span className="text-sm font-semibold leading-tight">{cat.name}</span>
                <span className="text-xs text-muted">{cat.count} товаров</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function BrandGrid({ limit, showHeading = true }: { limit?: number; showHeading?: boolean }) {
  const items = limit ? brands.slice(0, limit) : brands;
  return (
    <section className="py-8 md:py-12">
      <div className="container-page">
        {showHeading && <SectionHeading title="Популярные бренды" href="/brands" />}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {items.map((brand) => (
            <Link
              key={brand.slug}
              href={`/category/building-materials?brand=${brand.slug}`}
              className="flex aspect-[3/2] items-center justify-center rounded border border-line bg-white p-4 transition-all hover:border-brand-dark hover:shadow-md"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={brand.logo} alt={brand.name} className="max-h-12 max-w-full object-contain grayscale transition-all hover:grayscale-0" loading="lazy" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
