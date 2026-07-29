import React, { useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/navigation';

import { Autoplay, Navigation } from 'swiper/modules';



const HomeSlider = () => {
    return (
            <div className="HomeSlider py-3 overflow-hidden">
                <div className="container overflow-hidden">
                    <Swiper spaceBetween={10} 
                    navigation={true} 
                    modules={[Navigation, Autoplay]}
                    loop={true}
                    autoplay={{
                        delay: 2500,
                        disableOnInteraction: false,
                    }} 
                    className="mySwiper overflow-hidden">  
                    <SwiperSlide>
                        <div className="item rounded-md overflow-hidden">
                            <img src={new URL('../../assets/1.jpg', import.meta.url).href} alt='Slide 1' className='w-full' />
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="item rounded-md overflow-hidden">
                            <img src={new URL('../../assets/2.jpg', import.meta.url).href} alt='Slide 2' className='w-full' />
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="item rounded-md overflow-hidden">
                            <img src={new URL('../../assets/3.jpg', import.meta.url).href} alt='Slide 3' className='w-full' />
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="item rounded-md overflow-hidden">
                            <img src={new URL('../../assets/4.jpg', import.meta.url).href} alt='Slide 4' className='w-full' />
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="item rounded-md overflow-hidden">
                            <img src={new URL('../../assets/5.jpg', import.meta.url).href} alt='Slide 5' className='w-full' />
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="item rounded-md overflow-hidden">
                            <img src={new URL('../../assets/6.jpg', import.meta.url).href} alt='Slide 6' className='w-full' />
                        </div>
                    </SwiperSlide>
                    </Swiper>
                </div>
            </div>
        )
}

export default HomeSlider;