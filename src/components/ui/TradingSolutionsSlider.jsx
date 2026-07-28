import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay ,Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

import solutionsData from "../../data/solutionsData";

function TradingSolutionsSlider() {
  return (
    <Swiper
      modules={[Pagination, Autoplay]}
      slidesPerView={3}
      spaceBetween={30}
      loop={true}
      speed={700}
       grabCursor={true}
       allowTouchMove={true}
        observer={true}
        observeParents={true}
          watchOverflow={false}
      breakpoints={{
    0: {
      slidesPerView: 1,
      spaceBetween: 0,
      
    },

    640: {
      slidesPerView: 2,
      spaceBetween: 20,
    },

    1024: {
      slidesPerView: 3,
      spaceBetween: 30,
    },
  }}

      pagination={{
        clickable: true,
      }}
      autoplay={{
        delay: 2000,
        disableOnInteraction: false,
        pauseOnMouseEnter: false,
      }}
      className="solutionsSwiper pb-[80px]"
    >
      {solutionsData.map((item) => (
        <SwiperSlide key={item.id}>
          <div className="card">
            <img src={item.image} alt={item.title} />
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}

export default TradingSolutionsSlider;