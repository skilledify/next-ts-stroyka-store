"use client";

import { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import type { Product } from "@/lib/types";
import LegacyPicture from "./LegacyPicture";

/**
 * Галерея товара. В legacy на странице товара один блок .product-card__img-block;
 * перелистывание реализовано поверх него без добавления видимых контрольных элементов.
 */
export default function ProductGallery({ product }: { product: Product }) {
  const swiperRef = useRef<SwiperType | null>(null);
  const [index, setIndex] = useState(0);

  const images = [
    "/images/temp/product-page/product.webp",
    product.image,
    "/images/temp/category-page/product-2.webp",
    "/images/temp/category-page/product-3.webp",
  ];

  return (
    <div className="product-card__img-block" style={{ width: 572, maxWidth: "100%" }}>
      <Swiper
        slidesPerView={1}
        speed={300}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        onSlideChange={(swiper) => setIndex(swiper.activeIndex)}
        className="product-card__gallery"
      >
        {images.map((src, i) => (
          <SwiperSlide key={`${src}-${i}`}>
            <div
              role="button"
              tabIndex={0}
              aria-label="Следующее изображение товара"
              style={{ cursor: "pointer" }}
              onClick={() => swiperRef.current?.slideNext()}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") swiperRef.current?.slideNext();
              }}
            >
              <LegacyPicture src={src} alt={`${product.name} — изображение ${index + 1}`} />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
