import Link from "next/link";
import { ChevronRight, Star } from "lucide-react";
import { cn } from "@/lib/utils";

export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Навигация" className="flex flex-wrap items-center gap-1.5 py-4 text-xs text-muted">
      <Link href="/" className="hover:text-ink">Главная</Link>
      {items.map((item, i) => (
        <span key={i} className="flex items-center gap-1.5">
          <ChevronRight className="size-3" />
          {item.href ? (
            <Link href={item.href} className="hover:text-ink">{item.label}</Link>
          ) : (
            <span className="text-ink-soft">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}

export function PageHero({
  title,
  image,
  breadcrumbs = [],
  subtitle,
}: {
  title: string;
  image?: string;
  breadcrumbs?: { label: string; href?: string }[];
  subtitle?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-surface">
      {image && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={image} alt="" className="absolute inset-0 size-full object-cover object-center opacity-30" />
      )}
      <div className="container-page relative py-8 md:py-12">
        <Breadcrumbs items={breadcrumbs} />
        <h1 className="page-title">{title}</h1>
        {subtitle && <p className="mt-2 max-w-2xl text-sm text-ink-soft md:text-base">{subtitle}</p>}
      </div>
    </section>
  );
}

export function SectionHeading({
  title,
  href,
  linkLabel = "Смотреть все",
  className,
}: {
  title: string;
  href?: string;
  linkLabel?: string;
  className?: string;
}) {
  return (
    <div className={cn("mb-6 flex items-end justify-between gap-4", className)}>
      <h2 className="section-title">{title}</h2>
      {href && (
        <Link href={href} className="shrink-0 text-sm font-medium text-ink-soft transition-colors hover:text-ink">
          {linkLabel} →
        </Link>
      )}
    </div>
  );
}

export function Rating({ value, count, className }: { value: number; count?: number; className?: string }) {
  return (
    <div className={cn("flex items-center gap-1 text-xs", className)}>
      <div className="flex gap-0.5">
        {[1, 2, 3, 4, 5].map((n) => (
          <Star
            key={n}
            className={cn("size-3.5", n <= Math.round(value) ? "fill-brand-dark text-brand-dark" : "fill-line text-line")}
          />
        ))}
      </div>
      <span className="font-semibold text-ink-soft">{value.toFixed(1)}</span>
      {count !== undefined && <span className="text-muted">({count})</span>}
    </div>
  );
}

export function QuantityStepper({
  value,
  onChange,
  min = 1,
  max = 999,
}: {
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
}) {
  return (
    <div className="inline-flex items-center rounded border border-line">
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        className="flex size-10 items-center justify-center text-xl text-ink-soft hover:bg-surface"
        aria-label="Уменьшить"
      >
        −
      </button>
      <input
        type="number"
        value={value}
        min={min}
        max={max}
        onChange={(e) => onChange(Math.max(min, Math.min(max, Number(e.target.value) || min)))}
        className="w-12 border-x border-line py-2 text-center text-sm outline-none"
        aria-label="Количество"
      />
      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        className="flex size-10 items-center justify-center text-xl text-ink-soft hover:bg-surface"
        aria-label="Увеличить"
      >
        +
      </button>
    </div>
  );
}

export function Accordion({ items }: { items: { title: string; content: string }[] }) {
  return (
    <div className="divide-y divide-line rounded border border-line">
      {items.map((item, i) => (
        <details key={i} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between px-5 py-4 font-semibold marker:hidden">
            {item.title}
            <span className="text-xl transition-transform group-open:rotate-45">+</span>
          </summary>
          <div className="px-5 pb-5 text-sm leading-relaxed text-ink-soft">{item.content}</div>
        </details>
      ))}
    </div>
  );
}
