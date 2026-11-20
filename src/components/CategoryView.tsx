"use client";

import { useMemo, useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import { products } from "@/lib/data";
import ProductCard from "./ProductCard";
import { Breadcrumbs } from "./ui";
import type { Category } from "@/lib/types";

export default function CategoryView({
  category,
  initialBrand,
  query,
}: {
  category: Category;
  initialBrand?: string;
  query?: string;
}) {
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(200000);
  const [selectedBrands, setSelectedBrands] = useState<string[]>(initialBrand ? [initialBrand] : []);
  const [onlyStock, setOnlyStock] = useState(false);
  const [sort, setSort] = useState("popular");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filtered = useMemo(() => {
    let result = products.filter((p) => p.category === category.slug);
    if (query) result = result.filter((p) => p.name.toLowerCase().includes(query.toLowerCase()));
    result = result.filter((p) => p.price >= minPrice && p.price <= maxPrice);
    if (selectedBrands.length) result = result.filter((p) => selectedBrands.includes(p.brand.toLowerCase()));
    if (onlyStock) result = result.filter((p) => p.inStock);
    if (sort === "cheap") result = [...result].sort((a, b) => a.price - b.price);
    if (sort === "expensive") result = [...result].sort((a, b) => b.price - a.price);
    if (sort === "rating") result = [...result].sort((a, b) => b.rating - a.rating);
    return result;
  }, [category.slug, query, minPrice, maxPrice, selectedBrands, onlyStock, sort]);

  const categoryBrands = Array.from(new Set(products.filter((p) => p.category === category.slug).map((p) => p.brand)));

  const toggleBrand = (brand: string) =>
    setSelectedBrands((prev) =>
      prev.includes(brand.toLowerCase()) ? prev.filter((b) => b !== brand.toLowerCase()) : [...prev, brand.toLowerCase()]
    );

  const reset = () => {
    setMinPrice(0);
    setMaxPrice(200000);
    setSelectedBrands([]);
    setOnlyStock(false);
    setSort("popular");
  };

  const filters = (
    <div className="space-y-6">
      <div>
        <h3 className="mb-3 font-semibold">Цена, ₽</h3>
        <div className="flex items-center gap-2">
          <input
            type="number"
            value={minPrice}
            onChange={(e) => setMinPrice(Number(e.target.value))}
            className="input h-10 px-3"
            aria-label="Минимальная цена"
          />
          <span className="text-muted">—</span>
          <input
            type="number"
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            className="input h-10 px-3"
            aria-label="Максимальная цена"
          />
        </div>
        <input
          type="range"
          min={0}
          max={200000}
          step={1000}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="mt-4 w-full"
          aria-label="Диапазон цены"
        />
        <div className="mt-1 flex justify-between text-xs text-muted">
          <span>0 ₽</span>
          <span>200 000 ₽</span>
        </div>
      </div>

      <div>
        <h3 className="mb-3 font-semibold">Бренд</h3>
        <div className="space-y-2">
          {categoryBrands.map((brand) => (
            <label key={brand} className="flex cursor-pointer items-center gap-2 text-sm text-ink-soft">
              <input
                type="checkbox"
                checked={selectedBrands.includes(brand.toLowerCase())}
                onChange={() => toggleBrand(brand)}
                className="size-4 accent-[#fbe303]"
              />
              {brand}
              <span className="ml-auto text-xs text-muted">
                {products.filter((p) => p.category === category.slug && p.brand === brand).length}
              </span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <h3 className="mb-3 font-semibold">Наличие</h3>
        <label className="flex cursor-pointer items-center gap-2 text-sm text-ink-soft">
          <input
            type="checkbox"
            checked={onlyStock}
            onChange={(e) => setOnlyStock(e.target.checked)}
            className="size-4 accent-[#fbe303]"
          />
          Только в наличии
        </label>
      </div>

      <button onClick={reset} className="btn-outline w-full">
        Сбросить фильтры
      </button>
    </div>
  );

  return (
    <main>
      <div className="container-page">
        <Breadcrumbs items={[{ label: "Каталог", href: "/catalog" }, { label: category.name }]} />
        <h1 className="page-title mb-6">{category.name}</h1>
      </div>

      <div className="container-page pb-12">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button onClick={() => setFiltersOpen(true)} className="btn-outline lg:hidden">
              <SlidersHorizontal className="size-4" /> Фильтры
            </button>
            <span className="text-sm text-muted">Найдено: {filtered.length}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted">Сортировка:</span>
            <select value={sort} onChange={(e) => setSort(e.target.value)} className="input h-10 w-auto py-0">
              <option value="popular">По популярности</option>
              <option value="cheap">Сначала дешевле</option>
              <option value="expensive">Сначала дороже</option>
              <option value="rating">По рейтингу</option>
            </select>
          </div>
        </div>

        <div className="flex gap-6">
          <aside className="hidden w-[240px] shrink-0 lg:block">
            <div className="sticky top-4 rounded border border-line bg-white p-5">{filters}</div>
          </aside>

          <div className="flex-1">
            {filtered.length ? (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
                {filtered.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="rounded border border-line bg-white p-12 text-center">
                <p className="text-lg font-semibold">Товары не найдены</p>
                <p className="mt-2 text-sm text-muted">Попробуйте изменить параметры фильтра</p>
                <button onClick={reset} className="btn-primary mt-5">Сбросить фильтры</button>
              </div>
            )}
          </div>
        </div>
      </div>

      {filtersOpen && (
        <div className="fixed inset-0 z-[100] lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setFiltersOpen(false)} />
          <div className="absolute inset-y-0 right-0 w-[320px] max-w-[90vw] overflow-y-auto bg-white p-5">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-bold">Фильтры</h2>
              <button onClick={() => setFiltersOpen(false)} aria-label="Закрыть"><X className="size-5" /></button>
            </div>
            {filters}
            <button onClick={() => setFiltersOpen(false)} className="btn-primary mt-6 w-full">
              Показать {filtered.length} товаров
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
