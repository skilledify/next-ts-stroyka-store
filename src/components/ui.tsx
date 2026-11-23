"use client";

import Link from "next/link";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { legacySrc } from "./LegacyPicture";

type Crumb = { label: string; href?: string };

export function Breadcrumbs({ items, className }: { items: Crumb[]; className?: string }) {
  return (
    <ul className={cn("broadcrumbs", className)}>
      <li>
        <Link href="/">Главная</Link>
      </li>
      {items.map((item, index) => (
        <li key={`${item.label}-${index}`}>
          {item.href ? <Link href={item.href}>{item.label}</Link> : item.label}
        </li>
      ))}
    </ul>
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
  breadcrumbs?: Crumb[];
  subtitle?: string;
}) {
  return (
    <section className="page-hero st-block">
      <div className="large-container">
        <div
          className="page-hero__inner"
          style={image ? { backgroundImage: `url('${legacySrc(image)}')` } : undefined}
        >
          <div className="container">
            <div className="page-hero__body">
              {breadcrumbs.length > 0 && (
                <Breadcrumbs items={breadcrumbs} className="page-hero__broadcrumbs" />
              )}
              <h1 className="page-hero__title hero-title">{title}</h1>
              {subtitle && <p className="page-hero__descr">{subtitle}</p>}
            </div>
          </div>
        </div>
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
    <div className={cn("title-block", className)}>
      <h2 className="title-block__title main-title">{title}</h2>
      {href && (
        <Link href={href} className="title-block__more-btn main-btn main-btn--right-icon">
          <span>{linkLabel}</span>
          <svg>
            <use href="/images/icons/icons.svg#chevron-right24" />
          </svg>
        </Link>
      )}
    </div>
  );
}

export function Rating({ value, count, className }: { value: number; count?: number; className?: string }) {
  const filled = Math.round(value);
  return (
    <div className={cn("rating", className)} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
      <span style={{ display: "inline-flex", gap: 2 }} aria-hidden="true">
        {[1, 2, 3, 4, 5].map((star) => (
          <svg
            key={star}
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill={star <= filled ? "#FBE303" : "#D1D1D3"}
          >
            <path d="M12 2.6l2.83 5.74 6.34.92-4.59 4.47 1.08 6.31L12 17.25l-5.66 2.79 1.08-6.31L2.83 9.26l6.34-.92L12 2.6z" />
          </svg>
        ))}
      </span>
      <span className="rating__value" style={{ fontWeight: 500 }}>
        {value.toFixed(1)}
      </span>
      {count !== undefined && (
        <span className="rating__count" style={{ color: "#8B8D92" }}>
          ({count})
        </span>
      )}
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
    <div className="num-input">
      <input
        type="number"
        className="num-input-area"
        min={min}
        max={max}
        value={value}
        onChange={(event) =>
          onChange(Math.max(min, Math.min(max, Number(event.target.value) || min)))
        }
        aria-label="Количество"
      />
      <button
        type="button"
        className="num-input-btn-up main-btn"
        onClick={() => onChange(Math.min(max, value + 1))}
        aria-label="Увеличить количество"
      >
        +
      </button>
      <button
        type="button"
        className="num-input-btn-down main-btn"
        onClick={() => onChange(Math.max(min, value - 1))}
        aria-label="Уменьшить количество"
      >
        -
      </button>
    </div>
  );
}

export function Accordion({ items }: { items: { title: string; content: string }[] }) {
  const [opened, setOpened] = useState<number | null>(0);

  return (
    <div className="delivery-spoller__body js-spoller" data-accordion>
      {items.map((item, index) => {
        const active = opened === index;
        return (
          <div className="delivery-spoller__item" key={`${item.title}-${index}`}>
            <button
              type="button"
              className={cn("delivery-spoller__btn js-spoller-btn", active && "_active")}
              onClick={() => setOpened(active ? null : index)}
              aria-expanded={active}
            >
              {item.title}
            </button>
            <div
              className={cn("delivery-spoller__area js-spoller-area", active && "_active")}
              style={{ height: active ? "auto" : 0 }}
            >
              <div className="delivery-spoller__area-inner js-spoller-area-inner">
                {item.content.split("\n\n").map((paragraph, paragraphIndex) => (
                  <p key={paragraphIndex}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
