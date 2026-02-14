import React from 'react';
import { Link } from 'react-router-dom';

const BannerBox = (props) => {
    return (
        <div className="banner-box">
            <div className="box BannerBox overflow-hidden rounded-lg group">
                <Link to="/">
                    <img src={props.imageSrc} alt="alt text" className='w-full rounded-md group-hover:scale-105 transition-transform duration-300' />
                </Link>
                
            </div>
        </div>
    );
};

export default BannerBox;