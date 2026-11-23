"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import LegacyPicture from "@/components/LegacyPicture";
import { legacyReviews } from "@/lib/legacy-data";

export default function ReviewsSlider() {
  return (
    <section className="reviews">
      <div className="reviews__wrapper">
        <div className="container">
          <div className="reviews__title-block title-block">
            <h2 className="reviews__title main-title">Отзывы</h2>
            <div
              className="title-block__slider-arrows dynamic-transfer"
              data-dt="reviews-slider,after,600,max"
            >
              <button
                type="button"
                className="reviews-slider__prev slide-prev"
                aria-label="Предыдущий отзыв"
              >
                <svg>
                  <use href="/images/icons/icons.svg#arrow-left24" />
                </svg>
              </button>
              <button
                type="button"
                className="reviews-slider__next slide-next"
                aria-label="Следующий отзыв"
              >
                <svg>
                  <use href="/images/icons/icons.svg#arrow-right24" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        <div className="outside-container">
          <div className="reviews__bounding-block">
            <div className="container">
              <Swiper
                modules={[Navigation]}
                className="reviews-slider"
                wrapperClass="reviews-slider__wrapper"
                slidesPerView={1}
                slidesPerGroup={1}
                watchOverflow
                spaceBetween={16}
                speed={500}
                navigation={{
                  prevEl: ".reviews-slider__prev",
                  nextEl: ".reviews-slider__next",
                }}
                breakpoints={{
                  360: { slidesPerView: 1 },
                  768: { slidesPerView: 1.5 },
                  1024: { slidesPerView: 2 },
                  1204: { slidesPerView: 3 },
                }}
              >
                {legacyReviews.map((review, index) => (
                  <SwiperSlide key={index} className="reviews-slider__slide reviews-item">
                    <div className="reviews-item__header">
                      <LegacyPicture src={review.avatar} alt="" imgClassName="reviews-item__avatar" />
                      <h6 className="reviews-item__name">{review.name}</h6>
                    </div>
                    <div className="reviews-item__text">
                      <p>{review.text}</p>
                    </div>
                    <div className="reviews-item__footer">{review.date}</div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
