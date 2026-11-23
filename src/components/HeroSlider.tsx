"use client";

import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Navigation, Pagination } from "swiper/modules";
import LegacyPicture from "@/components/LegacyPicture";
import { heroSlides } from "@/lib/data";

export default function HeroSlider() {
  return (
    <section className="hero">
      <div className="large-container">
        <Swiper
          modules={[Autoplay, EffectFade, Navigation, Pagination]}
          className="hero__slider hero-slider"
          wrapperClass="hero-slider__wrapper"
          slidesPerView={1}
          slidesPerGroup={1}
          watchOverflow
          spaceBetween={0}
          speed={500}
          loop
          autoplay={{ delay: 3000, disableOnInteraction: true }}
          effect="fade"
          fadeEffect={{ crossFade: true }}
          navigation={{ prevEl: ".hero-slider__prev", nextEl: ".hero-slider__next" }}
          pagination={{ el: ".slider-arrows__dots", type: "bullets", clickable: true }}
        >
          {heroSlides.map((slide, index) => {
            const titleWords = slide.title.split(" ");
            // В legacy первое описание разбито переводом строки перед «и товары».
            const [descrFirst, descrRest] = slide.description.split(" и товары");
            return (
              <SwiperSlide key={index} className="hero-slider__slide hero-slide">
                <LegacyPicture
                  src={slide.image}
                  alt=""
                  imgClassName="hero-slide__bg-img"
                  imgProps={{ loading: "eager" }}
                />
                <div className="hero-slide__wrapper">
                  <div className="container">
                    <div className="hero-slide__inner">
                      <p className="hero-slide__title">
                        {titleWords[0]}
                        <br />
                        {titleWords.slice(1).join(" ")}
                      </p>
                      <p className="hero-slide__descr">
                        {descrRest !== undefined ? (
                          <>
                            {descrFirst} <br />и товары{descrRest}
                          </>
                        ) : (
                          slide.description
                        )}
                      </p>
                      <div>
                        <Link href="/catalog" className="hero-slide__btn main-btn main-btn--yellow">
                          Подробнее
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            );
          })}

          <div className="hero-slider__arrows slider-arrows">
            <div className="container">
              <div className="slider-arrows__inner">
                <button
                  type="button"
                  className="hero-slider__prev slide-prev"
                  aria-label="Предыдущий слайд"
                >
                  <svg>
                    <use href="/images/icons/icons.svg#arrow-left24" />
                  </svg>
                </button>
                <button
                  type="button"
                  className="hero-slider__next slide-next"
                  aria-label="Следующий слайд"
                >
                  <svg>
                    <use href="/images/icons/icons.svg#arrow-right24" />
                  </svg>
                </button>
                <div className="slider-arrows__dots" />
              </div>
            </div>
          </div>
        </Swiper>
      </div>
    </section>
  );
}
