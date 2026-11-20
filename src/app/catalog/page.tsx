import type { Metadata } from "next";
import { PageHero, SectionHeading } from "@/components/ui";
import { CategoryGrid } from "@/components/CatalogGrid";
import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/data";

export const metadata: Metadata = { title: "Каталог" };

export default function CatalogPage() {
  return (
    <main>
      <PageHero
        title="Каталог"
        image="/images/catalog-page/hero-bg.webp"
        breadcrumbs={[{ label: "Каталог" }]}
        subtitle="Вся продукция для строительства и ремонта в одном месте"
      />
      <CategoryGrid showHeading={false} />
      <section className="bg-surface py-8 md:py-12">
        <div className="container-page">
          <SectionHeading title="Все товары" />
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
