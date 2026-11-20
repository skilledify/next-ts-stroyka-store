"use client";

import Link from "next/link";
import { useState } from "react";
import { brands } from "@/lib/data";
import { cn } from "@/lib/utils";

const letters = ["Все", ..."АБВГДЕЖЗИКЛМНОПРСТУФХЦЧШЩЭЮЯ".split(""), "0-9"];

export default function BrandsView() {
  const [letter, setLetter] = useState("Все");

  const filtered = brands.filter((brand) => {
    if (letter === "Все") return true;
    if (letter === "0-9") return /\d/.test(brand.name);
    return brand.name.toUpperCase().startsWith(letter);
  });

  return (
    <>
      <div className="flex flex-wrap gap-1.5 border-y border-line py-4">
        {letters.map((l) => (
          <button
            key={l}
            onClick={() => setLetter(l)}
            className={cn(
              "min-w-8 rounded px-2 py-1.5 text-sm transition-colors",
              letter === l ? "bg-brand font-bold" : "text-ink-soft hover:bg-surface"
            )}
          >
            {l}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4 py-8 sm:grid-cols-3 md:grid-cols-4">
        {filtered.map((brand) => (
          <Link
            key={brand.slug}
            href={`/category/building-materials?brand=${brand.slug}`}
            className="flex flex-col items-center gap-4 rounded border border-line bg-white p-6 text-center transition-shadow hover:shadow-md"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={brand.logo} alt={brand.name} className="h-14 object-contain grayscale transition-all hover:grayscale-0" />
            <div>
              <p className="font-semibold">{brand.name}</p>
              <p className="mt-1 text-xs text-muted">{brand.country} · {brand.count} товаров</p>
            </div>
          </Link>
        ))}
        {!filtered.length && <p className="col-span-full py-8 text-center text-muted">Бренды на эту букву не найдены</p>}
      </div>
    </>
  );
}
