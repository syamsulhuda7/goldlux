import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

export default function Carousel({ items = [] }) {
  return (
    <Swiper slidesPerView={1} loop={true}>
      {items.map((item, i) => (
        <SwiperSlide key={i}>{item}</SwiperSlide>
      ))}
    </Swiper>
  );
}
