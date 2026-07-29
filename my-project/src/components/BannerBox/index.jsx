import React from 'react';
import { Link } from 'react-router-dom';

const BannerBox = (props) => {
    return (
        <div className="banner-box w-full">
            <div className="box BannerBox overflow-hidden rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 group">
                <Link to="/" className="block w-full h-full">
                    <img src={props.imageSrc} alt="Banner" className='w-full h-full object-cover rounded-lg group-hover:scale-110 transition-transform duration-500' />
                </Link>
            </div>
        </div>
    );
};

export default BannerBox;