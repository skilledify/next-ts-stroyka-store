import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import BrandsView from "@/components/BrandsView";

export const metadata: Metadata = { title: "Все бренды" };

export default function BrandsPage() {
  return (
    <main className="main brands-page">
      <PageHero
        title="Все бренды"
        image="/images/brends-page/hero-bg.webp"
        breadcrumbs={[{ label: "Все продавцы" }]}
      />
      <BrandsView />
    </main>
  );
}
