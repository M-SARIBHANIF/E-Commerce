import React from 'react';
import { Link } from 'react-router-dom';
import Rating from '@mui/material/Rating';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import { FaHeart } from "react-icons/fa";
import { GoGitCompare } from "react-icons/go";
import { MdOutlineZoomOutMap } from "react-icons/md";
import Tooltip from '@mui/material/Tooltip';



const ProductItems = () => {
    return (
        <div className="group product-items shadow-md overflow-hidden rounded-md transition-all duration-300 hover:shadow-lg">
            <div className="imgWrapper w-full h-[270px] overflow-hidden relative group rounded-lg">
                <img 
                    src="1a.jpg" 
                    alt="Product" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <span className="absolute top-3 left-3 bg-red-600 text-white text-[10px] uppercase font-bold px-2 py-1 rounded shadow-sm animate-pulse z-10">
                    Sale
                </span>
                <div className="absolute top-3 right-3 flex flex-col gap-3 transition-all duration-500 ease-in-out opacity-0 translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 z-20">
                    <Tooltip title="Add to Wishlist" placement="left">
                        <Button className="!w-10 !h-10 !min-w-[40px] !rounded-full !bg-white !p-0 shadow-md hover:!bg-black !text-black hover:!text-white transition-all duration-300">
                            <FaHeart className="text-lg" />
                        </Button>
                    </Tooltip>
                    <Tooltip title="Compare" placement="left">
                        <Button className="!w-10 !h-10 !min-w-[40px] !rounded-full !bg-white !p-0 shadow-md hover:!bg-black !text-black hover:!text-white transition-all duration-300">
                            <GoGitCompare className="text-lg" />
                        </Button>
                    </Tooltip>
                    <Tooltip title="Quick View" placement="left">
                        <Button className="!w-10 !h-10 !min-w-[40px] !rounded-full !bg-white !p-0 shadow-md hover:!bg-black !text-black hover:!text-white transition-all duration-300">
                            <MdOutlineZoomOutMap className="text-lg" />
                        </Button>
                    </Tooltip>
                </div>
            </div>

            <div className="info p-3 py-5 transition-all duration-300">
                <h6 className='text-[13px]'><Link to="/product" className='link transition-all hover:text-primary'>Product brand</Link></h6>
                <h3 className='text-[13px] title mt-1 font-[500] text-[#000] mb-1 transition-colors duration-300'><Link to="/product" className='link transition-all hover:text-primary'>Product Name Here</Link></h3>
                <Rating name="size-small" defaultValue={4} size="small" readOnly/>
                <div className="flex items-center gap-2">
                    <span className='oldprice line-through text-gray-500'>$67.00</span>
                    <span className='price text-primary font-bold transition-all duration-300'>$67.00</span>
                </div>
            </div>   
        </div>
    );
};

export default ProductItems;