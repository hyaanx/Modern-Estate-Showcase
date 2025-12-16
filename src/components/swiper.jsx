import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { useRef, useEffect, useState } from "react";
import { propertyData } from "./propertiesData";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "./swiperStyle.css";

function MySlider() {
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const [swiperInstance, setSwiperInstance] = useState(null);

  useEffect(() => {
    if (swiperInstance && prevRef.current && nextRef.current) {
      swiperInstance.params.navigation.prevEl = prevRef.current;
      swiperInstance.params.navigation.nextEl = nextRef.current;
      swiperInstance.navigation.init();
      swiperInstance.navigation.update();
    }
  }, [swiperInstance]);
  return (
    <div className="swiper container mt-10 overflow-visible!" id="residencies">
      <div className="swiper-info flex justify-between items-center mb-10">
        <div className="info-left">
          <h2 className="text-[#ffa500] text-[26px] font-semibold">
            Best Choices
          </h2>
          <h1 className="text-[#1f3e72] text-3xl font-bold mt-2">
            Popular Residencies
          </h1>
        </div>
        <div className="navigation flex gap-2">
          <button
            ref={prevRef}
            className="text-[1.1rem] px-2 py-1 text-blue-500 bg-white rounded-md border-0 cursor-pointer shadow-[0_0_5px_1px_#00000040]"
          >
            <i className="fa-solid fa-angle-left"></i>
          </button>

          <button
            ref={nextRef}
            className="text-[1.1rem] px-2 py-1 text-blue-500 bg-white rounded-md border-0 cursor-pointer shadow-[0_0_5px_1px_#00000040]"
          >
            <i className="fa-solid fa-angle-right"></i>
          </button>
        </div>
      </div>
      <Swiper
        className=""
        modules={[Navigation]}
        spaceBetween={30}
        slidesPerView={4}
        breakpoints={{
          320: { slidesPerView: 1 },
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
          1280: { slidesPerView: 4 },
        }}
        onSwiper={setSwiperInstance}
        navigation={{
          prevEl: prevRef.current,
          nextEl: nextRef.current,
        }}
      >
        {propertyData.properties.map((list) => (
          <SwiperSlide key={list.id} className="grid! gap-2.5 p-2.5">
            <img src={list.image} alt={list.alt} className="rounded-2xl" />
            <div className="price text-[20px] font-semibold text-[#8c8b8b]">
              <i className="fa-solid fa-dollar-sign text-[#ffa500]"></i>
              {list.price}
            </div>
            <h2 className="text-2xl text-[#1f3e72] font-bold">{list.title}</h2>
            <p className="text-[#8c8b8b] text-[0.7rem]">{list.description}</p>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}

export default MySlider;
