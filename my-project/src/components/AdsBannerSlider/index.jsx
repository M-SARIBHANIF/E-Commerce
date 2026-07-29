import React, { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay,Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import BannerBox from '../BannerBox';

const AdsBannerSlider = (props) => {
    return (
        <div className="py-5 w-full overflow-hidden">
            <Swiper
                slidesPerView={props.items}
                spaceBetween={10}
                navigation={true}
                modules={[Navigation, Autoplay]}
                loop={true}
                autoplay={{
                delay: 2500,
                disableOnInteraction: false,
                }}
                className="mySwiper overflow-hidden"
            >
               <SwiperSlide>
                    <BannerBox imageSrc="a.png" Link={"/"}/>
               </SwiperSlide>

               <SwiperSlide>
                    <BannerBox imageSrc="a.png" Link={"/"}/>
               </SwiperSlide>

               <SwiperSlide>
                    <BannerBox imageSrc="a.png" Link={"/"}/>
               </SwiperSlide>

               <SwiperSlide>
                    <BannerBox imageSrc="a.png" Link={"/"}/>
               </SwiperSlide>
            </Swiper>
        </div>
    );
};

export default AdsBannerSlider;