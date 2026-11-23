import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import CartView from "@/components/CartView";

export const metadata: Metadata = { title: "Корзина" };

export default function CartPage() {
  return (
    <main className="main cart-page">
      <PageHero
        title="Корзина"
        image="/images/cart-page/hero-bg.webp"
        breadcrumbs={[{ label: "Корзина" }]}
      />
      <CartView />
    </main>
  );
}
