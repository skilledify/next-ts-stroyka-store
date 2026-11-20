import { notFound } from "next/navigation";
import ProductDetail from "@/components/ProductDetail";
import ProductSlider from "@/components/ProductSlider";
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

  const related = products.filter((p) => p.category === product.category && p.id !== product.id);
  const fallback = related.length >= 4 ? related : products.filter((p) => p.id !== product.id).slice(0, 10);

  return (
    <main>
      <div className="container-page">
        <Breadcrumbs
          items={[
            { label: "Каталог", href: "/catalog" },
            { label: product.categoryName, href: `/category/${product.category}` },
            { label: product.name },
          ]}
        />
      </div>
      <section className="container-page pb-10">
        <ProductDetail product={product} />
      </section>
      <ProductSlider title="Похожие товары" products={fallback} href={`/category/${product.category}`} className="bg-surface" />
    </main>
  );
}
