import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay,Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import { Link } from 'react-router-dom';

import c1 from '../../assets/c1.png';
import c2 from '../../assets/c2.png';
import c3 from '../../assets/c3.png';
import c4 from '../../assets/c4.png';
import c5 from '../../assets/c5.png';
import c6 from '../../assets/c6.png';
import c7 from '../../assets/c7.png';
import c8 from '../../assets/c8.png';
import c9 from '../../assets/c9.png';


const HomeCatSlider = () => {
    return (
        <div className="HomeCatSlider pt-4 py-8 overflow-hidden">
            <div className="container overflow-hidden">
                <Swiper
                    slidesPerView={8}
                    spaceBetween={10}
                    navigation={false}
                    modules={[Navigation, Autoplay]}
                    loop={true}
                    autoplay={{
                    delay: 2500,
                    disableOnInteraction: false,
                    }}
                    className="mySwiper overflow-hidden"
                >
                    <SwiperSlide>
                        <Link to="/category/1">
                            <div className="item py-7 px-3 bg-white rounded-sm text-center flex items-center justify-center flex-col">
                                <img src={c1} alt="Category 1" className='w-[60px]' />
                                <h4 className='text-[15px] font-[500] mt-3'>Category 1</h4>
                            </div>
                        </Link>
                    </SwiperSlide>

                    <SwiperSlide>
                        <Link to="/category/1">
                            <div className="item py-7 px-3 bg-white rounded-sm text-center flex items-center justify-center flex-col">
                                <img src={c1} alt="Category 1" className='w-[60px]' />
                                <h4 className='text-[15px] font-[500] mt-3'>Category 1</h4>
                            </div>
                        </Link>
                    </SwiperSlide>

                    <SwiperSlide>
                        <Link to="/category/1">
                            <div className="item py-7 px-3 bg-white rounded-sm text-center flex items-center justify-center flex-col">
                                <img src={c1} alt="Category 1" className='w-[60px]' />
                                <h4 className='text-[15px] font-[500] mt-3'>Category 1</h4>
                            </div>
                        </Link>
                    </SwiperSlide>

                    <SwiperSlide>
                        <Link to="/category/1">
                            <div className="item py-7 px-3 bg-white rounded-sm text-center flex items-center justify-center flex-col">
                                <img src={c1} alt="Category 1" className='w-[60px]' />
                                <h4 className='text-[15px] font-[500] mt-3'>Category 1</h4>
                            </div>
                        </Link>
                    </SwiperSlide>

                    <SwiperSlide>
                        <Link to="/category/1">
                            <div className="item py-7 px-3 bg-white rounded-sm text-center flex items-center justify-center flex-col">
                                <img src={c1} alt="Category 1" className='w-[60px]' />
                                <h4 className='text-[15px] font-[500] mt-3'>Category 1</h4>
                            </div>
                        </Link>
                    </SwiperSlide>

                    <SwiperSlide>
                        <Link to="/category/1">
                            <div className="item py-7 px-3 bg-white rounded-sm text-center flex items-center justify-center flex-col">
                                <img src={c1} alt="Category 1" className='w-[60px]' />
                                <h4 className='text-[15px] font-[500] mt-3'>Category 1</h4>
                            </div>
                        </Link>
                    </SwiperSlide>

                    <SwiperSlide>
                        <Link to="/category/1">
                            <div className="item py-7 px-3 bg-white rounded-sm text-center flex items-center justify-center flex-col">
                                <img src={c1} alt="Category 1" className='w-[60px]' />
                                <h4 className='text-[15px] font-[500] mt-3'>Category 1</h4>
                            </div>
                        </Link>
                    </SwiperSlide>

                    <SwiperSlide>
                        <Link to="/category/1">
                            <div className="item py-7 px-3 bg-white rounded-sm text-center flex items-center justify-center flex-col">
                                <img src={c1} alt="Category 1" className='w-[60px]' />
                                <h4 className='text-[15px] font-[500] mt-3'>Category 1</h4>
                            </div>
                        </Link>
                    </SwiperSlide>
                </Swiper>
            </div>
        </div>        
    );
}


export default HomeCatSlider;