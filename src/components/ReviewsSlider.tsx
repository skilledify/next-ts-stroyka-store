"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { Quote } from "lucide-react";
import { reviews } from "@/lib/data";
import { Rating, SectionHeading } from "./ui";

import "swiper/css";
import "swiper/css/navigation";

export default function ReviewsSlider() {
  return (
    <section className="bg-surface py-10 md:py-14">
      <div className="container-page">
        <SectionHeading title="Отзывы покупателей" />
        <div className="relative px-1">
          <Swiper
            modules={[Navigation]}
            navigation
            spaceBetween={16}
            slidesPerView={1}
            breakpoints={{ 640: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}
            className="!pb-12"
          >
            {reviews.map((review) => (
              <SwiperSlide key={review.id} className="h-auto">
                <div className="flex h-full flex-col rounded border border-line bg-white p-5">
                  <Quote className="mb-3 size-7 text-brand-dark" />
                  <Rating value={review.rating} />
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-soft">{review.text}</p>
                  <div className="mt-5 flex items-center gap-3 border-t border-line pt-4">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={review.avatar} alt="" className="size-10 rounded-full object-cover" />
                    <div>
                      <div className="text-sm font-semibold">{review.name}</div>
                      <div className="text-xs text-muted">{review.date}</div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
