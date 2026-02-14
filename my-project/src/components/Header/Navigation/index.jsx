import React,{ useState } from 'react';
import Button from '@mui/material/Button';
import { CiMenuFries } from "react-icons/ci";
import { HiOutlineArrowRightStartOnRectangle } from "react-icons/hi2";
import { Link } from 'react-router-dom';
import { SiFreelancer } from "react-icons/si";
import CatagoryPanel from './CatagoryPanel';



const Navigation = () => {

    const [isOpenCatagorypanel, setIsOpenCatagoryPanel] = useState(false);

    const openCatagorypanel = () => {
        setIsOpenCatagoryPanel(true);
    }

    return (
        <>
        <nav>
            <div className="container flex items-center justify-end gap-9">
                <div className="col_1 w-[15%]">
                    <Button className='!text-black gap-2 w-full text-[12px]' onClick={openCatagorypanel}><CiMenuFries/>Shop by Category<HiOutlineArrowRightStartOnRectangle className='ml-auto'/></Button>
                </div>
                <div className="col_2 w-[65%]">
                    <ul className='flex items-center gap-3 nav'>
                        <li className='list-none'>
                            <Link to="/" className='link transition text-[14px] font-[500] !text-black hover:!text-[red]'><Button>Home</Button></Link>
                        </li>
                        <li className='list-none relative'>
                            <Link to="/" className='link transition text-[14px] font-[500] !text-black hover:!text-[red]'><Button>Fasion</Button>
                                <div className="submenu absolute top-[120%] left-[0%] min-w-[200px] bg-white shadow-md opacity-0 transition-all">
                                    <ul>
                                        <li className='list-none w-full relative'>
                                            <Link to="/" className='w-full'>
                                                <Button className='w-full !text-left !justify-start !rounded-none'>
                                                        Men
                                                </Button>
                                                    <div className="submenu absolute top-[0%] left-[100%] min-w-[200px] bg-white shadow-md opacity-0 transition-all">
                                                        <ul>
                                                            <li className='list-none w-full'>
                                                                <Link to="/" className='w-full'>
                                                                    <Button className='w-full !text-left !justify-start !rounded-none'>
                                                                            T-Shirt
                                                                    </Button>
                                                                </Link>
                                                            </li>
                                                            <li className='list-none w-full'>
                                                                <Link to="/" className='w-full'>
                                                                    <Button className='w-full !text-left !justify-start !rounded-none'>
                                                                            Jeans
                                                                    </Button>
                                                                </Link>
                                                            </li>
                                                            <li className='list-none w-full'>
                                                                <Link to="/" className='w-full'>
                                                                    <Button className='w-full !text-left !justify-start !rounded-none'>
                                                                            Foot Wear
                                                                    </Button>
                                                                </Link>
                                                            </li>
                                                            <li className='list-none w-full'>
                                                                <Link to="/" className='w-full'>
                                                                    <Button className='w-full !text-left !justify-start !rounded-none'>
                                                                            Watch
                                                                    </Button>
                                                                </Link>
                                                            </li>
                                                            <li className='list-none w-full'>
                                                                <Link to="/" className='w-full'>
                                                                    <Button className='w-full !text-left !justify-start !rounded-none'>
                                                                            Accessories
                                                                    </Button>
                                                                </Link>
                                                            </li>
                                                        </ul>
                                                    </div>
                                            </Link>
                                        </li>
                                        <li className='list-none w-full'>
                                            <Link to="/" className='w-full'>
                                                <Button className='w-full !text-left !justify-start !rounded-none'>
                                                        Women
                                                </Button>
                                            </Link>
                                        </li>
                                        <li className='list-none w-full'>
                                            <Link to="/" className='w-full'>
                                                <Button className='w-full !text-left !justify-start !rounded-none'>
                                                        Kids
                                                </Button>
                                            </Link>
                                        </li>
                                        <li className='list-none w-full'>
                                            <Link to="/" className='w-full'>
                                                <Button className='w-full !text-left !justify-start !rounded-none'>
                                                        Girl
                                                </Button>
                                            </Link>
                                        </li>
                                        <li className='list-none w-full'>
                                            <Link to="/" className='w-full'>
                                                <Button className='w-full !text-left !justify-start !rounded-none'>
                                                        Boys
                                                </Button>
                                            </Link>
                                        </li>
                                    </ul>
                                </div>
                            </Link>
                        </li>  
                        <li className='list-none'>
                            <Link to="/" className='link transition text-[14px] font-[500] !text-black hover:!text-[red]'><Button>Electronics</Button></Link>
                        </li>  
                        <li className='list-none'>
                            <Link to="/" className='link transition text-[14px] font-[500] !text-black hover:!text-[red]'><Button>Bags</Button></Link>
                        </li>  
                        <li className='list-none'>
                            <Link to="/" className='link transition text-[14px] font-[500] !text-black hover:!text-[red]'><Button>Footware</Button></Link>
                        </li>  
                        <li className='list-none'>
                            <Link to="/" className='link transition text-[14px] font-[500] !text-black hover:!text-[red]'><Button>Groceries</Button></Link>
                        </li>  
                        <li className='list-none'>
                            <Link to="/" className='link transition text-[14px] font-[500] !text-black hover:!text-[red]'><Button>Wellness</Button></Link>
                        </li>  
                        <li className='list-none'>
                            <Link to="/" className='link transition text-[14px] font-[500] !text-black hover:!text-[red]'><Button>Wellness</Button></Link>
                        </li>  
                        <li className='list-none'>
                            <Link to="/" className='link transition text-[14px] font-[500] !text-black hover:!text-[red]'><Button>Jewellery</Button></Link>
                        </li>                             
                    </ul>        
                </div>
                <div className="col_3 w-[20%]">
                    <p className='text-[12px] font-[500] text-right flex items-center justify-end gap-3 mb-0 mt-0'><SiFreelancer/>Free International Delivery</p>
                </div>
            </div>
        </nav>
        <CatagoryPanel isOpenCatagorypanel={isOpenCatagorypanel} setIsOpenCatagoryPanel={setIsOpenCatagoryPanel}/>
        </>
    );
};

export default Navigation;