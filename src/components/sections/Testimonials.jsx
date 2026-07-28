// src/components/sections/Testimonials.jsx

import { useRef } from "react";
import { ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";

import testimonialsData from "../../data/testimonialsData";
import TestimonialCard from "../ui/TestimonialCard";

function Testimonials() {
  const swiperRef = useRef(null);

  return (
    <section className="w-full py-[50px] overflow-hidden">

      {/* Heading */}
      <div className="mx-full mx-auto text-center">
        <h2
          className="
            metropolis font-medium
            text-[30px] md:text-[34px] lg:text-[36px]
            leading-[44px] tracking-[-0.02em]
            text-[#181D27]
          "
        >
          Trading Success Stories
        </h2>

        <p
          className="
            mt-[18px]
            metropolis
            text-[16px] lg:text-[18px]
            leading-[28px]
            text-black
          "
        >
          Hear from our satisfied clients who've achieved success with
          MEDATIQ Market's expert insights and advanced trading.
        </p>
      </div>

      {/* Slider */}
      <div className="relative mt-[46px] px-12 md:px-0">

        <Swiper
          modules={[Navigation]}
          onSwiper={(swiper) => (swiperRef.current = swiper)}
          slidesPerView={"auto"}
          spaceBetween={24}
          speed={700}
          loop={true}
          slidesPerGroup={1}
          slidesPerGroupAuto={false}
          centeredSlides={false}
          
          loop
          watchSlidesProgress
          loopedSlides={testimonialsData.length}
          observer={true}
          observeParents={true}
          
          breakpoints={{
    0: {
    slidesPerView: 1,
    spaceBetween: 0,
    centeredSlides: false,
  },

  640: {
    slidesPerView: "auto",
    spaceBetween: 24,
    centeredSlides: false,
  },
  }}
          className="!overflow-hidden [&_.swiper-wrapper]:items-stretch"
        >
          {testimonialsData.map((item) => (
            <SwiperSlide
              key={item.id}
              className="w-full sm:!w-[290px] md:!w-[320px] lg:!w-[28vw] xl:!w-[30vw] 2xl:!w-[32vw] transition-all duration-500 ease-in-out">
              <TestimonialCard item={item} />
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Left arrow */}
        <button
          onClick={() => swiperRef.current?.slidePrev()}
          className="
            flex
            absolute 
            top-1/2 
            left-4
            -translate-y-1/2
            w-10 
            h-10
            md:w-[58px]
            md:h-[58px]
            rounded-full
            bg-white/65 backdrop-blur-md
            items-center justify-center
            shadow-[0_20px_45px_rgba(0,0,0,0.15)]
            transition-all duration-300
            hover:bg-white hover:scale-105
            cursor-pointer
            z-50
          "
        >
          <ChevronLeft size={22} />
        </button>

        {/* Right arrow */}
        <button
          onClick={() => swiperRef.current?.slideNext()}
          className="
            flex
            absolute 
            top-1/2 
            right-4
            -translate-y-1/2 
            w-10
            h-10
            md:w-[58px] md:h-[58px]
            rounded-full
            bg-white/65 backdrop-blur-md
            items-center justify-center
            shadow-[0_20px_45px_rgba(0,0,0,0.15)]
            transition-all duration-300
            hover:bg-white hover:scale-105
            cursor-pointer
            z-50
          "
        >
          <ChevronRight size={22} />
        </button>

      </div>

      {/* Button */}
      <div className="flex justify-center mt-[46px]">
        <button
          className="
            group
            w-[238px] h-[48px]
            rounded-full
            bg-[#001D30]
            flex items-center justify-center
            gap-2
          "
        >
          <span className="metropolis font-semibold text-white">
            Write a Review
          </span>
          <ArrowUpRight
            size={16}
            className="text-white transition-all duration-300 group-hover:rotate-45"
          />
        </button>
      </div>

    </section>
  );
}

export default Testimonials;