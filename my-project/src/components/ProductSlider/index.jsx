import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay,Navigation } from 'swiper/modules';
import ProductItems from '../ProductItems';
import 'swiper/css';
import 'swiper/css/navigation';

const ProductSlider = (props) => {
    return (
        <div className="product-slider py-5 overflow-hidden">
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
                        <ProductItems/>
                    </SwiperSlide>
                    <SwiperSlide>
                        <ProductItems/>
                    </SwiperSlide>
                    <SwiperSlide>
                        <ProductItems/>
                    </SwiperSlide>
                    <SwiperSlide>
                        <ProductItems/>
                    </SwiperSlide>
                    <SwiperSlide>
                        <ProductItems/>
                    </SwiperSlide>
                    <SwiperSlide>
                        <ProductItems/>
                    </SwiperSlide>
                    <SwiperSlide>
                        <ProductItems/>
                    </SwiperSlide>
                </Swiper>
        </div>
    );
};

export default ProductSlider;