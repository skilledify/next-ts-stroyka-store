import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import { PaymentContent } from "@/components/Forms";

export const metadata: Metadata = { title: "Доставка и оплата" };

export default function PaymentPage() {
  return (
    <main className="main payment-page">
      <PageHero
        title="Доставка и оплата"
        image="/images/payment-page/hero-bg.webp"
        breadcrumbs={[{ label: "Доставка и оплата" }]}
      />
      <PaymentContent />
    </main>
  );
}
