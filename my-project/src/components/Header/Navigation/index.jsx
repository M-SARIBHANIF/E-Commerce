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
        <nav className='py-2'>
            <div className="container flex items-center justify-end gap-9">
                <div className="col_1 w-[15%]">
                    <Button className='!text-black gap-2 w-full text-[12px]' onClick={openCatagorypanel}><CiMenuFries/>Shop by Category<HiOutlineArrowRightStartOnRectangle className='ml-auto'/></Button>
                </div>
                <div className="col_2 w-[65%]">
                    <ul className='flex items-center justify-center gap-5'>
                        <li className='list-none'>
                            <Button><Link to="/" className='link transition text-[12px] font-[500] !text-black hover:!text-[red]'>Home</Link></Button>
                        </li>
                        <li className='list-none'>
                            <Button><Link to="/" className='link transition text-[12px] font-[500] !text-black hover:!text-[red]'>Fasion</Link></Button>
                        </li>  
                        <li className='list-none'>
                            <Button><Link to="/" className='link transition text-[12px] font-[500] !text-black hover:!text-[red]'>Electronics</Link></Button>
                        </li>  
                        <li className='list-none'>
                            <Button><Link to="/" className='link transition text-[12px] font-[500] !text-black hover:!text-[red]'>Bags</Link></Button>
                        </li>  
                        <li className='list-none'>
                            <Button><Link to="/" className='link transition text-[12px] font-[500] !text-black hover:!text-[red]'>Footware</Link></Button>
                        </li>  
                        <li className='list-none'>
                            <Button><Link to="/" className='link transition text-[12px] font-[500] !text-black hover:!text-[red]'>Groceries</Link></Button>
                        </li>  
                        <li className='list-none'>
                            <Button><Link to="/" className='link transition text-[12px] font-[500] !text-black hover:!text-[red]'>Beauty Wellness</Link></Button>
                        </li>  
                        <li className='list-none'>
                            <Button><Link to="/" className='link transition text-[12px] font-[500] !text-black hover:!text-[red]'>Wellness</Link></Button>
                        </li>  
                        <li className='list-none'>
                            <Button><Link to="/" className='link transition text-[12px] font-[500] !text-black hover:!text-[red]'>Jewellery</Link></Button>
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