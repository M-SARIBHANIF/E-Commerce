import { IoMdTime } from "react-icons/io";
import React from 'react';
import { Link } from "react-router-dom";

const BlogItem = () => {
    return (
        <div className="blogItem group">
            <div className="imgWrapper w-full overflow-hidden rounded-sm cursor-pointer relative">
                <img 
                    src="blog.jpg" 
                    alt="Blog Post" 
                    className="w-full h-auto transition-transform duration-500 group-hover:scale-110"
                />
                <span className="flex items-center justify-center text-white absolute right-3 top-3 z-50 bg-gray-500 bg-opacity-20 backdrop-blur-sm rounded-sm px-3 py-1 gap-1 hover:bg-opacity-30 transition-all duration-300">
                    <IoMdTime className="text-sm" />
                    <span className="text-sm">5 min read</span>
                </span>
            </div>
            <div className="info py-4 cursor-pointer">
                <h2 className="text-lg font-semibold text-gray-900 line-clamp-2 mb-2">
                <Link to="/blog-post" className="text-lg font-semibold text-gray-900 hover:text-orange-600 transition-colors duration-200">
                    Lorem ipsum, dolor sit amet consectetur adipisicing.
                </Link>
                </h2>
                <p className="text-sm text-gray-600 line-clamp-3 mb-4">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Ducimus fugiat cumque laborum doloribus voluptatibus reprehenderit....
                </p>
                <Link to="/blog-post" className="text-sm text-blue-600 hover:text-blue-800 font-medium transition-colors duration-200">
                    Read More →
                </Link>
            </div>
        </div>
    );
}

export default BlogItem;