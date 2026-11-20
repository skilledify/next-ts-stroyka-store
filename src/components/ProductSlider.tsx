"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import type { Product } from "@/lib/types";
import ProductCard from "./ProductCard";
import { SectionHeading } from "./ui";

import "swiper/css";
import "swiper/css/navigation";

export default function ProductSlider({
  title,
  products,
  href,
  className = "",
}: {
  title: string;
  products: Product[];
  href?: string;
  className?: string;
}) {
  return (
    <section className={`py-8 md:py-12 ${className}`}>
      <div className="container-page">
        <SectionHeading title={title} href={href} />
        <div className="relative px-1">
          <Swiper
            modules={[Navigation]}
            navigation
            spaceBetween={16}
            slidesPerView={2}
            breakpoints={{
              480: { slidesPerView: 2 },
              640: { slidesPerView: 3 },
              900: { slidesPerView: 4 },
              1204: { slidesPerView: 5 },
            }}
            className="!pb-12"
          >
            {products.map((product) => (
              <SwiperSlide key={product.id} className="h-auto">
                <ProductCard product={product} className="h-full" />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
