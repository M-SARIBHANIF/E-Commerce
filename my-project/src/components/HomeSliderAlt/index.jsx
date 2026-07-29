import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import { EffectFade, Navigation, Pagination } from 'swiper/modules';
import { Button } from '@mui/material';

const HomeSlidderAlt = () => {
    return (
        <Swiper
            spaceBetween={30}
            effect={'fade'}
            navigation={true}
            pagination={{
                clickable: true,
            }}
            loop={true}
            modules={[EffectFade, Navigation, Pagination]}
            className="mySwiper HomeSliderAlt"
        >
            <SwiperSlide>
                {/* CHANGE 1: Added h-[500px] to force landscape height */}
                <div className="item w-full h-[500px] rounded-md overflow-hidden relative group">
                    
                    {/* CHANGE 2: Added class to make image fill the landscape box */}
                    <img 
                        src="blog.jpg" 
                        alt="Big Sale" 
                        className="w-full h-full object-cover" 
                    />

                    <div className="info absolute top-0 -right-[100%] opacity-0 w-[50%] h-[100%] p-5 flex flex-col justify-center transition-all duration-500">
                        <h4 className="text-[18px] font-[600] text-white mb-3 w-full text-left">Big Sale</h4>
                        <h2 className="text-[35px] font-[700] text-white w-full">Welcome to Our Store</h2>
                        <h3 className="text-[18px] font-[600] text-white mb-3 w-full text-left">Discover the best products at unbeatable prices.</h3>
                        <h3 className="text-[18px] font-[600] text-white mb-2 w-full text-left flex items-center gap-2">Starting at only <span className='text-[#ff5722] text-[30px]'>$59.99</span></h3>
                        <Button
                            variant="contained"
                            sx={{
                                backgroundColor: '#ff5722',
                                alignSelf: 'flex-start',
                                marginTop: '12px',
                                position: 'relative',
                                overflow: 'hidden',
                                '&::before': {
                                    content: '""',
                                    position: 'absolute',
                                    top: '50%',
                                    left: '50%',
                                    width: '0',
                                    height: '0',
                                    backgroundColor: 'rgba(255,255,255,0.3)',
                                    borderRadius: '50%',
                                    transform: 'translate(-50%, -50%)',
                                    transition: 'width 0.6s, height 0.6s',
                                },
                                '&:hover::before': {
                                    width: '300px',
                                    height: '300px',
                                },
                            }}
                        >
                            Shop Now
                        </Button>
                    </div>
                </div>
            </SwiperSlide>
            
            <SwiperSlide>
                {/* Applied same changes to the second slide */}
                <div className="item w-full h-[500px] rounded-md overflow-hidden relative group">
                    <img 
                        src="blog.jpg" 
                        alt="Store products" 
                        className="w-full h-full object-cover" 
                    />
                    
                    <div className="info absolute top-0 -right-[100%] opacity-0 w-[50%] h-[100%] p-5 flex flex-col justify-center transition-all duration-500">
                        <h4 className="text-[18px] font-[600] text-white mb-3 w-full text-left">Big Sale</h4>
                        <h2 className="text-[35px] font-[700] text-white w-full">Welcome to Our Store</h2>
                        <h3 className="text-[18px] font-[600] text-white mb-3 w-full text-left">Discover the best products at unbeatable prices.</h3>
                        <h3 className="text-[18px] font-[600] text-white mb-2 w-full text-left flex items-center gap-2">Starting at only <span className='text-[#ff5722] text-[30px]'>$59.99</span></h3>
                        <Button
                            variant="contained"
                            sx={{
                                backgroundColor: '#ff5722',
                                alignSelf: 'flex-start',
                                marginTop: '12px',
                                position: 'relative',
                                overflow: 'hidden',
                                '&::before': {
                                    content: '""',
                                    position: 'absolute',
                                    top: '50%',
                                    left: '50%',
                                    width: '0',
                                    height: '0',
                                    backgroundColor: 'rgba(255,255,255,0.3)',
                                    borderRadius: '50%',
                                    transform: 'translate(-50%, -50%)',
                                    transition: 'width 0.6s, height 0.6s',
                                },
                                '&:hover::before': {
                                    width: '300px',
                                    height: '300px',
                                },
                            }}
                        >
                            Shop Now
                        </Button>
                    </div>
                </div>
            </SwiperSlide>
        </Swiper>
    );
};

export default HomeSlidderAlt;