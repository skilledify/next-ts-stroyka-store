import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import { BrandGrid } from "@/components/CatalogGrid";
import BrandsView from "@/components/BrandsView";

export const metadata: Metadata = { title: "Все бренды" };

export default function BrandsPage() {
  return (
    <main>
      <PageHero
        title="Все бренды"
        image="/images/brends-page/hero-bg.webp"
        breadcrumbs={[{ label: "Бренды" }]}
        subtitle="Продукция проверенных производителей для стройки и ремонта"
      />
      <BrandGrid limit={8} />
      <div className="container-page pb-14">
        <h2 className="section-title mb-2">Все бренды</h2>
        <BrandsView />
      </div>
    </main>
  );
}
