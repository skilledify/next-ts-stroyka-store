import type { Metadata } from "next";
import "./globals.css";
import "./legacy.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://stroykastore.vercel.app"),
  title: {
    default: "СтройкаСтор — интернет-магазин строительных материалов",
    template: "%s — СтройкаСтор",
  },
  description:
    "Интернет-магазин строительных материалов и товаров для ремонта. Более 5000 товаров, быстрая доставка, выгодные цены.",
  keywords: ["стройка", "строительные материалы", "ремонт", "интернет-магазин"],
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: { url: "/apple-touch-icon.png", sizes: "180x180" },
  },
  openGraph: {
    title: "СтройкаСтор — интернет-магазин строительных материалов",
    description: "Всё для ремонта и стройки в одном месте",
    type: "website",
    locale: "ru_RU",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru" className="webp">
      <body>
        <div className="wrapper">
          <Header />
          {children}
          <Footer />
        </div>
      </body>
    </html>
  );
}
