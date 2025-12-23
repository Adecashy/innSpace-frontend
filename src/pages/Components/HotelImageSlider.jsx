import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination } from "swiper/modules"

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const HotelImageSlider = ({ images }) => {
    if (!images || images.length === 0) return null
    
  return (
    <Swiper 
        modules={[Navigation, Pagination]}
        navigation
        pagination={{ clickable: true }}
        spaceBetween={20}
        slidesPerView={1}
        className='max-w-7xl mx-auto'
    >
        {images.map((img, ind)=> (
            <SwiperSlide key={ind}>
                <img src={img} alt={`Hotel image ${ind + 1}`} className='w-full max-h-[400px] object-contain  rounded-2xl' />
            </SwiperSlide>
        ))}
    </Swiper>
  )
}

export default HotelImageSlider