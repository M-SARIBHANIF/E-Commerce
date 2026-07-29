// use rafc to create a React functional component
import React from 'react';
import { Link } from 'react-router-dom';
import Search from '../Search';
import Badge from '@mui/material/Badge';
import { styled } from '@mui/material/styles';
import IconButton from '@mui/material/IconButton';
import { RiShoppingCartLine } from "react-icons/ri";
import { GrCompare } from "react-icons/gr";
import { IoHeartOutline } from "react-icons/io5";
import Tooltip from '@mui/material/Tooltip';
import Navigation from './Navigation';

const StyledBadge = styled(Badge)(({ theme }) => ({
  '& .MuiBadge-badge': {
    right: -3,
    top: 13,
    border: `2px solid ${(theme.vars ?? theme).palette.background.paper}`,
    padding: '0 4px',
  },
}));

const Header = () => {
  return (
  <header className='bg-white shadow-sm'>
      <div className='top-strip py-2 bg-gray-50 border-b border-gray-200'>
        <div className='container'>
          <div className='flex items-center justify-between'>
            <div className='col1 w-[50%]'>
              <p className='text-[13px] font-[500] text-gray-700'>
                Get up to 50% off new season styles. Limited time only.
              </p>
            </div>
            <div className='col2 flex items-center justify-end'>
              <ul className='flex justify-center gap-4'>
                <li className='list-none'>
                  <Link to="/help-center" className='text-[13px] font-[500] link text-gray-600 hover:text-red-600 transition-colors duration-200'>Help Center</Link>
                </li>
                <li className='list-none'>
                  <Link to="/order-tracking" className='text-[13px] font-[500] link text-gray-600 hover:text-red-600 transition-colors duration-200'>Order Tracking</Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div className='header py-4 border-b border-gray-200'>
        <div className='container flex items-center justify-between'>
          <div className='col1 w-[25%]'>
            <Link to={"/"} className="hover:opacity-80 transition-opacity duration-300"><img src='./logo.jpg' alt="Logo" className="max-w-full"/></Link>
          </div>
          <div className='col2 w-[45%]'>
            <Search/>
          </div>
          <div className='col3 w-[30%] flex items-center pl-5'>
            <ul className='flex items-center justify-end gap-4 w-full'>
              <li className='list-none'>
                <Link to="/SignIn" className='link transition-colors text-[13px] text-gray-700 hover:text-red-600 duration-200'>Sign In</Link> <span className='text-gray-300 mx-1'>|</span> <Link to="/Register" className='link transition-colors text-[13px] text-gray-700 hover:text-red-600 duration-200'>Register</Link>
              </li>
              <li>
                <Tooltip title="Cart">
                <IconButton aria-label="cart" size="small">
                <StyledBadge badgeContent={4} color="secondary">
                <RiShoppingCartLine className="text-lg" />
                </StyledBadge>
                </IconButton>
                </Tooltip>
              </li>
              <li>
                <Tooltip title="Compare">
                <IconButton aria-label="cart" size="small">
                <StyledBadge badgeContent={4} color="secondary">
                <GrCompare className="text-lg" />
                </StyledBadge>
                </IconButton>
                </Tooltip>
              </li>
              <li>
                <Tooltip title="Wish List">
                <IconButton aria-label="cart" size="small">
                <StyledBadge badgeContent={4} color="secondary">
                <IoHeartOutline className="text-lg" />
                </StyledBadge>
                </IconButton>
                </Tooltip>
              </li>
            </ul>
          </div>  
        </div> 
      </div>

      <Navigation/>

    </header>
  );
};

export default Header;