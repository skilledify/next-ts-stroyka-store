import { notFound } from "next/navigation";
import CategoryView from "@/components/CategoryView";
import { categories, getCategory } from "@/lib/data";

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ brand?: string; q?: string }>;
};

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const category = getCategory(slug);
  return { title: category?.name ?? "Категория" };
}

export default async function CategoryPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const { brand, q } = await searchParams;
  const category = getCategory(slug);
  if (!category) notFound();

  return (
    <main className="main category-page">
      <CategoryView category={category} initialBrand={brand} query={q} />
    </main>
  );
}
