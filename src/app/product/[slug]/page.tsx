import { notFound } from "next/navigation";
import ProductDetail from "@/components/ProductDetail";
import { Breadcrumbs } from "@/components/ui";
import { getProduct, products } from "@/lib/data";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);
  return { title: product?.name ?? "Товар", description: product?.description };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  return (
    <main className="main product-page">
      <div className="container">
        <Breadcrumbs
          items={[
            { label: "Каталог", href: "/catalog" },
            { label: product.categoryName, href: `/category/${product.category}` },
            { label: product.name },
          ]}
          className="product-page__broadcrumbs"
        />
      </div>
      <ProductDetail product={product} />
    </main>
  );
}
