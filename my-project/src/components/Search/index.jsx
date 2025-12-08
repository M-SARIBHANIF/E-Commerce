import React from 'react';
import Button from '@mui/material/Button';
import { MdOutlineSearch } from "react-icons/md";

const Search = () => {
    return (
        <div className='searchBox w-[100%] h-[50px] bg-[#f5f5f5] rounded-[5px] relative p-2'>
            <input type="text" placeholder='Search for products...' className='w-[100%] h-[35px] focus:outline-none bg-none p-2 text-[15px]'/>
            <Button className='!absolute top-[7px] right-[5px] z-50 !w-[37px] !min-w-[37px] h-[37px] !rounded-full !text-black'><MdOutlineSearch className='text-black text-[22px]'/></Button>
        </div>
    )
}

export default Search;