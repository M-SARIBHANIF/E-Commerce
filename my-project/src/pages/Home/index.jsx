import React from 'react';
import HomeSlider from '../../components/HomeSlider';
import HomeCatSlider from '../../components/HomeCatSlider';
import { FaShippingFast } from "react-icons/fa";
import AdsBannerSlider from '../../components/AdsBannerSlider';
import ProductSlider from '../../components/ProductSlider';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay,Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import { Link } from 'react-router-dom';

import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
import BlogItem from '../../components/BlogItem';
import HomeSlidderAlt from '../../components/HomeSliderAlt';
import BannerBoxAlt from '../../components/BannerBoxAlt';



const Home = () => {

    const [value, setValue] = React.useState(0);

    const handleChange = (event, newValue) => {
        setValue(newValue);
    };

    return (
        <>
            <HomeSlider/>
            <HomeCatSlider/>

            <section className='bg-white py-5'>
                <div className="container">
                    <div className='flex items-center justify-between'>
                        <div className='leftsec'>
                            <h2 className='text-[22px] font-[600]'>Popular Products</h2>
                            <p className='text-[14px] font-[400]'>Do not miss our popular products</p>
                        </div>

                        <div className='rightsec'>
                            <Box sx={{ maxWidth: { xs: 320, sm: 480 }, bgcolor: 'background.paper' }}>
                                <Tabs
                                    value={value}
                                    onChange={handleChange}
                                    variant="scrollable"
                                    scrollButtons="auto"
                                    aria-label="scrollable auto tabs example"
                                >
                                    <Tab label="Item One" />
                                    <Tab label="Item Two" />
                                    <Tab label="Item Three" />
                                    <Tab label="Item Four" />
                                    <Tab label="Item Five" />
                                    <Tab label="Item Six" />
                                    <Tab label="Item Seven" />
                                </Tabs>
                            </Box>
                        </div>
                    </div>

                    <ProductSlider items={5}/>

                </div>
            </section>

            <section className='py-8 bg-white'>
                <div className="container flex items-center gap-4">
                    <div className="part1 w-[70%]">
                       <HomeSlidderAlt/>
                    </div>
                    <div className="part2 w-[30%] flex items-center justify-center flex-col gap-4">
                        <BannerBoxAlt info="left" image="b.jpg"/>
                        <BannerBoxAlt info="right" image="c.jpg"/>
                    </div>
                </div>
            </section>

            <section className='py-16 bg-white'>
                <div className='container'>
                    <div className="freeshipping w-full py-2 p-4 border-2 border-[#ff572280] flex items-center justify-between rounded-md mb-7">
                        <div className="col1 flex items-center gap-4">
                            <FaShippingFast className='text-[50px]'/>
                            <span className='text-[20px] font-[600] uppercase'>
                                Free Shipping
                            </span>
                        </div>

                        <div className="col2 border-l border-r border-gray-300 px-4">
                            <p className='mb-0 font-[500] mx-22 '>Free delivery Now an on Your order over $100</p>
                        </div>

                        <p className='font-bold text-[25px]'>- Shop Now!</p>    
                    </div>
                    <AdsBannerSlider items={4}/>
                </div>
            </section>

            <section className='py-4 pt-0 bg-white'>
                <div className="container">
                    <h2 className='text-[22px] font-[600]'>Latest Products</h2>
                    <ProductSlider items={6}/>
                    <AdsBannerSlider items={3}/>
                </div>
            </section>

            <section className='py-4 pt-0 bg-white'>
                <div className="container">
                    <h2 className='text-[22px] font-[600] mb-4'>Featured Products</h2>
                    <div className="border-4 border-[#ff572280] rounded-xl p-4">
                        <ProductSlider items={6}/>
                    </div>
                    <div className="mt-6">
                        <AdsBannerSlider items={3}/>
                    </div>
                </div>
            </section>

            <section className='py-5 pb-8 pt-0 bg-white blogSection'>
                <div className='container'>
                    <h2 className='text-[22px] font-[600] mb-4'>Blogs</h2>
                    <Swiper
                    slidesPerView={3}
                    spaceBetween={10}
                    navigation={true}
                    modules={[Navigation, Autoplay]}
                    loop={true}
                    autoplay={{
                    delay: 2500,
                    disableOnInteraction: true,
                    }}
                    className="mySwiper BlogSlider"
                    >
                    <SwiperSlide>
                        <BlogItem/>
                    </SwiperSlide>
                    <SwiperSlide>
                        <BlogItem/>
                    </SwiperSlide>
                    <SwiperSlide>
                        <BlogItem/>
                    </SwiperSlide>
                    <SwiperSlide>
                        <BlogItem/>
                    </SwiperSlide>
                    </Swiper>
                </div>
            </section>


        </>
    )
}

export default Home;