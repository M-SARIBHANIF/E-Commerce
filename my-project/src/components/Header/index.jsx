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
    <header className='bg-white'>
      <div className='top-strip py-2'>
        <div className='container'>
          <div className='flex items-center justify-between'>
            <div className='col1 w-[50%]'>
              <p className='text-[14px] font-[500]'>
                Get up to 50% off new season styles. Limited time only.
              </p>
            </div>
            <div className='col2 flex items-center justify-end'>
              <ul className='flex justify-center gap-3'>
                <li className='list-none'>
                  <Link to="/help-center" className='text-[14px] font-[500] link transition'>Help Center</Link>
                </li>
                <li className='list-none'>
                  <Link to="/order-tracking" className='text-[14px] font-[500] link transition'>Order Tracking</Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div className='header py-4 border-b-1 border-gray-200'>
        <div className='container flex items-center justify-between'>
          <div className='col1 w-[25%]'>
            <Link to={"/"}><img src='./logo.jpg'/></Link>
          </div>
          <div className='col2 w-[45%]'>
            <Search/>
          </div>
          <div className='col3 w-[30%] flex items-center pl-5'>
            <ul className='flex items-center justify-end gap-3 w-full'>
              <li className='list-none'>
                <Link to="/SignIn" className='link transition text-[14px]'>Sign In</Link> | <Link to="/Register" className='link transition text-[14px]'>Register</Link>
              </li>
              <li>
                <Tooltip title="Cart">
                <IconButton aria-label="cart">
                <StyledBadge badgeContent={4} color="secondary">
                <RiShoppingCartLine />
                </StyledBadge>
                </IconButton>
                </Tooltip>
              </li>
              <li>
                <Tooltip title="Compare">
                <IconButton aria-label="cart">
                <StyledBadge badgeContent={4} color="secondary">
                <GrCompare />
                </StyledBadge>
                </IconButton>
                </Tooltip>
              </li>
              <li>
                <Tooltip title="Wish List">
                <IconButton aria-label="cart">
                <StyledBadge badgeContent={4} color="secondary">
                <IoHeartOutline />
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