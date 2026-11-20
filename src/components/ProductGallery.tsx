"use client";

import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Thumbs, FreeMode, Navigation } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import type { Product } from "@/lib/types";

import "swiper/css";
import "swiper/css/thumbs";
import "swiper/css/free-mode";
import "swiper/css/navigation";

export default function ProductGallery({ product }: { product: Product }) {
  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperType | null>(null);
  const images = [
    product.image,
    "/images/temp/product-page/product.webp",
    "/images/temp/category-page/product-2.webp",
    "/images/temp/category-page/product-3.webp",
  ];

  return (
    <div className="flex flex-col gap-3">
      <Swiper
        modules={[Thumbs, Navigation]}
        spaceBetween={10}
        navigation
        thumbs={{ swiper: thumbsSwiper }}
        className="w-full rounded border border-line bg-white"
      >
        {images.map((src, i) => (
          <SwiperSlide key={i} className="flex aspect-square items-center justify-center p-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt={`${product.name} — фото ${i + 1}`} className="size-full object-contain" />
          </SwiperSlide>
        ))}
      </Swiper>
      <Swiper
        modules={[FreeMode, Thumbs]}
        onSwiper={setThumbsSwiper}
        spaceBetween={10}
        slidesPerView={4}
        freeMode
        watchSlidesProgress
        className="w-full"
      >
        {images.map((src, i) => (
          <SwiperSlide key={i} className="cursor-pointer rounded border border-line bg-white p-2 opacity-50 swiper-slide-thumb-active:opacity-100">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt="" className="aspect-square w-full object-contain" />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
