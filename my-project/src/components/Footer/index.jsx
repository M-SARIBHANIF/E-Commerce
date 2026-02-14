import React from 'react';
import { PiShippingContainerDuotone } from "react-icons/pi";
import { GiReturnArrow } from "react-icons/gi";
import { RiSecurePaymentFill } from "react-icons/ri";
import { GiShipBow } from "react-icons/gi";
import { MdSupportAgent } from "react-icons/md";
import { Link } from 'react-router-dom';
import { GrChatOption } from "react-icons/gr";
import { Button } from '@mui/material';



const Footer = () => {
    return (
        <>
        <footer className="py-6 border-t-2 border-gray-200 bg-gray-100">
            <div className="container">
                <div className="flex justify-center items-center gap-2 md:gap-6 lg:gap-10 py-8 pb-8">
                    <div className="col flex items-center justify-center flex-col group w-[20%]">
                        <PiShippingContainerDuotone className='text-[40px] group-hover:text-red-500 transition-colors duration-300 group-hover:scale-110' />
                        <h3 className='text-[16px] font-[500] mt-3'>
                            Free Shiping
                        </h3>
                        <p className='text-[14px] font-[500] text-gray-500'>
                            Free shipping on all order above $200
                        </p>
                    </div>
                    <div className="col flex items-center justify-center flex-col group w-[20%]">
                        <GiReturnArrow className='text-[40px] group-hover:text-red-500 transition-colors duration-300 group-hover:scale-110' />
                        <h3 className='text-[16px] font-[500] mt-3'>
                            30 Days Return
                        </h3>
                        <p className='text-[14px] font-[500] text-gray-500'>
                            Return within 30 days for an exchange
                        </p>
                    </div>
                    <div className="col flex items-center justify-center flex-col group w-[20%]">
                        <RiSecurePaymentFill className='text-[40px] group-hover:text-red-500 transition-colors duration-300 group-hover:scale-110' />
                        <h3 className='text-[16px] font-[500] mt-3'>
                            Secure Payment
                        </h3>
                        <p className='text-[14px] font-[500] text-gray-500'>
                            We ensure secure payment with PEV
                        </p>
                    </div>
                    <div className="col flex items-center justify-center flex-col group w-[20%]">
                        <GiShipBow className='text-[40px] group-hover:text-red-500 transition-colors duration-300 group-hover:scale-110' />
                        <h3 className='text-[16px] font-[500] mt-3'>
                            Best Quality
                        </h3>
                        <p className='text-[14px] font-[500] text-gray-500'>
                            We offer the best quality products
                        </p>
                    </div>
                    <div className="col flex items-center justify-center flex-col group w-[20%]">
                        <MdSupportAgent className='text-[40px] group-hover:text-red-500 transition-colors duration-300 group-hover:scale-110' />
                        <h3 className='text-[16px] font-[500] mt-3'>
                            24/7 Support
                        </h3>
                        <p className='text-[14px] font-[500] text-gray-500'>
                            We provide 24/7 customer support
                        </p>
                    </div>
                </div>
                <hr className='border-t border-gray-300' />

                <div className="footer flex py-8">
                    <div className="part1 w-[30%] border-r-2 border-gray-300">
                        <h2 className='text-[20px] font-[600] mb-4'>Contact Us</h2>
                        <p className='text-[13px] font-[400] pb-4'>Lorem ipsum dolor sit amet consectetur <br />adipisicing elit. Dolor, commodi?</p>
                        <Link to='/' className='text-red-500 font-[500] text-[13px]'>support@ecommerce.com</Link>
                        <span className='text-[22px] font-[600] block w-full mt-3 mb-5'><Link to='/' className='text-red-500 font-[500]'>+880 123456789</Link></span>
                        <div className="flex items-center gap-3 mt-4">
                            <GrChatOption className='text-[40px] text-red-500'/>
                            <span className='text-[16px] font-[600] pl-3'>Live Chat Support<br/>
                            Get Expert Help </span>
                        </div>
                    </div>
                    <div className="part2 w-[50%] flex pl-8">
                        <div className="col1 w-[50%]">
                            <h2 className='text-[20px] font-[600] mb-4'>Quick Links</h2>
                            <ul className='list'>
                                <li className='text-[13px] font-[400] mb-2 link list-none'><Link to='/'>Home</Link></li>
                                <li className='text-[13px] font-[400] mb-2 link list-none'><Link to='/shop'>Shop</Link></li>
                                <li className='text-[13px] font-[400] mb-2 link list-none'><Link to='/about'>About Us</Link></li>
                                <li className='text-[13px] font-[400] mb-2 link list-none'><Link to='/contact'>Contact Us</Link></li>
                                <li className='text-[13px] font-[400] mb-2 link list-none'><Link to='/'>Home</Link></li>
                                <li className='text-[13px] font-[400] mb-2 link list-none'><Link to='/shop'>Shop</Link></li>
                                <li className='text-[13px] font-[400] mb-2 link list-none'><Link to='/about'>About Us</Link></li>
                                <li className='text-[13px] font-[400] mb-2 link list-none'><Link to='/contact'>Contact Us</Link></li>
                            </ul>
                        </div>
                        <div className="col2 w-[50%]">
                            <h2 className='text-[20px] font-[600] mb-4'>Customer Service</h2>
                            <ul className='list'>
                                <li className='text-[13px] font-[400] mb-2 link list-none'><Link to='/'>Home</Link></li>
                                <li className='text-[13px] font-[400] mb-2 link list-none'><Link to='/shop'>Shop</Link></li>
                                <li className='text-[13px] font-[400] mb-2 link list-none'><Link to='/about'>About Us</Link></li>
                                <li className='text-[13px] font-[400] mb-2 link list-none'><Link to='/contact'>Contact Us</Link></li>
                                <li className='text-[13px] font-[400] mb-2 link list-none'><Link to='/'>Home</Link></li>
                                <li className='text-[13px] font-[400] mb-2 link list-none'><Link to='/shop'>Shop</Link></li>
                                <li className='text-[13px] font-[400] mb-2 link list-none'><Link to='/about'>About Us</Link></li>
                                <li className='text-[13px] font-[400] mb-2 link list-none'><Link to='/contact'>Contact Us</Link></li>
                            </ul>
                        </div>
                    </div>
                    <div className="part3 w-[20%] flex flex-col items-start justify-start pl-8">
                        <h2 className='text-[20px] font-[600] mb-4'>Newsletter</h2>
                        <p className='text-[13px] font-[400] mb-4'>Subscribe to our newsletter to get the latest updates and offers.<br/>
                        Lorem ipsum dolor sit amet.</p>
                        <div className="input w-full mb-3">
                            <input type="email" placeholder='Enter your email' className='w-full p-3 border-2 border-gray-300 rounded-md focus:outline-none focus:border-red-500' />
                        </div>
                        <div className="flex items-center gap-2 mb-4">
                            <input type="checkbox" id="agree" className='w-4 h-4 cursor-pointer' />
                            <label htmlFor="agree" className='text-[13px] font-[400] cursor-pointer'>I agree to the Terms & Conditions</label>
                        </div>
                        <Button variant="contained" sx={{ bgcolor: '#ef4444', width: '100%', '&:hover': { bgcolor: '#dc2626' } }}>
                            Subscribe
                        </Button>
                    </div>
                </div>
            </div>
        </footer>
        <div className="bg-gray-900 text-white py-6">
            <div className="container">
                <div className="flex justify-between items-center mb-6 pb-6 border-b border-gray-700">
                    <div className="flex gap-8">
                        <div className="flex items-center gap-3 group cursor-pointer">
                            <PiShippingContainerDuotone className='text-[24px] group-hover:text-red-500 transition-colors' />
                            <div>
                                <p className='text-[12px] text-gray-400'>Worldwide</p>
                                <p className='text-[14px] font-[600]'>Free Shipping</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 group cursor-pointer">
                            <RiSecurePaymentFill className='text-[24px] group-hover:text-red-500 transition-colors' />
                            <div>
                                <p className='text-[12px] text-gray-400'>Secure</p>
                                <p className='text-[14px] font-[600]'>100% Safe Payment</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 group cursor-pointer">
                            <MdSupportAgent className='text-[24px] group-hover:text-red-500 transition-colors' />
                            <div>
                                <p className='text-[12px] text-gray-400'>Support</p>
                                <p className='text-[14px] font-[600]'>24/7 Dedicated Help</p>
                            </div>
                        </div>
                    </div>
                    <div className="flex gap-4 items-center">
                        <span className='text-[12px] text-gray-400'>We Accept:</span>
                        <img src="https://img.icons8.com/color/48/000000/visa.png" alt="Visa" className='h-6 w-auto' />
                        <img src="https://img.icons8.com/color/48/000000/mastercard.png" alt="Mastercard" className='h-6 w-auto' />
                        <img src="https://img.icons8.com/color/48/000000/paypal.png" alt="PayPal" className='h-6 w-auto' />
                        <img src="https://img.icons8.com/color/48/000000/apple-pay.png" alt="Apple Pay" className='h-6 w-auto' />
                        <img src="https://img.icons8.com/color/48/000000/google-pay.png" alt="Google Pay" className='h-6 w-auto' />
                    </div>
                    <div className="flex gap-4">
                        <span className='text-[12px] text-gray-400'>Follow Us:</span>
                        <Link to="/" className="text-white hover:text-red-500 transition-colors text-[16px]">f</Link>
                        <Link to="/" className="text-white hover:text-red-500 transition-colors text-[16px]">𝕏</Link>
                        <Link to="/" className="text-white hover:text-red-500 transition-colors text-[16px]">in</Link>
                        <Link to="/" className="text-white hover:text-red-500 transition-colors text-[16px]">📷</Link>
                    </div>
                </div>
                <div className="flex justify-between items-center text-[13px] font-[400] text-gray-400">
                    <p>&copy; 2026 E-Commerce. All rights reserved(Ostrava).</p>
                    <div className="flex gap-6">
                        <Link to="/" className="hover:text-red-500 transition-colors">Privacy Policy</Link>
                        <Link to="/" className="hover:text-red-500 transition-colors">Terms of Service</Link>
                        <Link to="/" className="hover:text-red-500 transition-colors">Sitemap</Link>
                        <Link to="/" className="hover:text-red-500 transition-colors">Return Policy</Link>
                    </div>
                </div>
            </div>
        </div>
        </>
    );
};

export default Footer;