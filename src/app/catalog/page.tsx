import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import { CatalogSection } from "@/components/CategoryView";

export const metadata: Metadata = { title: "Каталог" };

export default function CatalogPage() {
  return (
    <main className="main catalog-page">
      <PageHero
        title="Каталог"
        image="/images/catalog-page/hero-bg.webp"
        breadcrumbs={[{ label: "Каталог" }]}
      />
      <CatalogSection />
    </main>
  );
}
