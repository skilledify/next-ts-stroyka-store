"use client";

import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Navigation, Pagination } from "swiper/modules";
import { heroSlides } from "@/lib/data";

import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function HeroSlider() {
  return (
    <section className="relative bg-[#e9e9e9]">
      <div className="relative mx-auto max-w-[1360px]">
        <Swiper
          modules={[Autoplay, EffectFade, Navigation, Pagination]}
          effect="fade"
          fadeEffect={{ crossFade: true }}
          speed={700}
          loop
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          navigation={{ nextEl: ".hero-next", prevEl: ".hero-prev" }}
          pagination={{ el: ".hero-pagination", clickable: true }}
          className="h-[340px] md:h-[440px] lg:h-[500px]"
        >
          {heroSlides.map((slide, i) => (
            <SwiperSlide key={i}>
              <div className="relative size-full">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={slide.image} alt="" className="absolute inset-0 size-full object-cover" />
                <div className="container-page relative flex size-full items-center">
                  <div className="max-w-[520px] py-10">
                    <span className="mb-4 inline-block rounded bg-brand px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-ink">
                      {slide.badge}
                    </span>
                    <h1 className="text-[34px] font-bold leading-[1.1] text-white drop-shadow md:text-[52px]">
                      {slide.title}
                    </h1>
                    <p className="mt-4 max-w-[420px] text-base text-white/90 drop-shadow md:text-lg">
                      {slide.description}
                    </p>
                    <Link href="/catalog" className="btn-primary mt-7">
                      Подробнее
                    </Link>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <div className="container-page relative">
        <button
          aria-label="Предыдущий слайд"
          className="hero-prev absolute -top-[74px] right-14 z-20 flex size-10 items-center justify-center rounded border border-line bg-white text-lg transition-colors hover:bg-brand max-md:hidden"
        >
          ←
        </button>
        <button
          aria-label="Следующий слайд"
          className="hero-next absolute -top-[74px] right-2 z-20 flex size-10 items-center justify-center rounded border border-line bg-white text-lg transition-colors hover:bg-brand max-md:hidden"
        >
          →
        </button>
        <div className="hero-pagination absolute -top-8 left-1/2 z-20 flex -translate-x-1/2 gap-2" />
      </div>
    </section>
  );
}
