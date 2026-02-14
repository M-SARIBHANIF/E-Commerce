import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import Divider from '@mui/material/Divider';
import { TbLayoutSidebarLeftCollapse } from "react-icons/tb";
import Button from '@mui/material/Button';
import { LuPlus } from "react-icons/lu";
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { AiOutlineMinus } from "react-icons/ai";





const CatagoryPanel = (props) =>{

    const [submenuindex, setSubmenuIndex] = useState(null);
    const [innersubmenuindex, setinnerSubmenuIndex] = useState(null);

    const toggleDrawer = (newOpen) => () => {
        props.setIsOpenCatagoryPanel(newOpen);
    };

    const opensubmenu = (index) => {
        if(submenuindex === index){
            setSubmenuIndex(null);
        }
        else{
        setSubmenuIndex(index);
            }   
        }

    const openInnersubmenu = (index) => {
        if(innersubmenuindex === index){
            setinnerSubmenuIndex(null);
        }
        else{
        setinnerSubmenuIndex(index);
            }   
        }

    const DrawerList = (
        <Box sx={{ width: 250 }} role="presentation" className='catagorypanel'>
            <h3 className='p-3 text-[20px] font-[500] flex items-center justify-between ' >Categories <TbLayoutSidebarLeftCollapse onClick={toggleDrawer(false)} className=' text-[20px]'/> </h3>
            <Divider />
            <div className="scroll">
                <ul className='w-full'>
                    <li className='list-none flex items-center relative flex-col'>
                        <Link to="/" className='w-full'><Button className='w-full !text-start !justify-start !px-3 !text-black'>Fasion</Button> </Link>{submenuindex===0 ? <AiOutlineMinus className='absolute top-[10px] right-[14px] cursor-pointer' onClick={()=>opensubmenu(0)}/>:<LuPlus className='absolute top-[10px] right-[14px] cursor-pointer' onClick={()=>opensubmenu(0)}/>} 
                            { submenuindex === 0 &&(
                                <ul className='sub-menu w-full pl-3'>
                                    <li className='list-none relative w-full'>
                                        <Link to="/" className='w-full'> <Button className='w-full !text-start !justify-start !px-3 !text-black'>Apparal </Button> </Link> {innersubmenuindex===0 ? <AiOutlineMinus className='absolute top-[10px] right-[14px] cursor-pointer' onClick={()=>openInnersubmenu(0)}/>:<LuPlus className='absolute top-[10px] right-[14px] cursor-pointer' onClick={()=>openInnersubmenu(0)}/>}
                                        { innersubmenuindex === 0 &&(
                                            <ul className='inner_sub-menu w-full pl-3'>
                                            <li className='list-none relative w-full mb-1'>
                                                <Link to="/" className='link w-full !text-start !justify-start !px-3 transition text-[14px]'>Smart Tablet</Link>
                                            </li>
                                            <li className='list-none relative w-full mb-1'>
                                                <Link to="/" className='link w-full !text-start !justify-start !px-3 transition text-[14px]'>Crepe T-Shirt</Link>
                                            </li>
                                            <li className='list-none relative w-full mb-1'>
                                                <Link to="/" className='link w-full !text-start !justify-start !px-3 transition text-[14px]'>Lether Watch</Link>
                                            </li>
                                            <li className='list-none relative w-full mb-1'>
                                                <Link to="/" className='link w-full !text-start !justify-start !px-3 transition text-[14px]'>Rolling Diamond</Link>
                                            </li>   
                                        </ul>
                                        )}
                                    </li>
                                </ul>
                            )}       
                    </li>
                    <li className='list-none flex items-center relative flex-col'>
                        <Link to="/" className='w-full'><Button className='w-full !text-start !justify-start !px-3 !text-black'>Fasion</Button> </Link>{submenuindex===1 ? <AiOutlineMinus className='absolute top-[10px] right-[14px] cursor-pointer' onClick={()=>opensubmenu(1)}/>:<LuPlus className='absolute top-[10px] right-[14px] cursor-pointer' onClick={()=>opensubmenu(1)}/>} 
                            { submenuindex === 1 &&(
                                <ul className='sub-menu  w-full pl-3'>
                                    <li className='list-none relative w-full'>
                                        <Link to="/" className='w-full'> <Button className='w-full !text-start !justify-start !px-3 !text-black'>Apparal </Button> </Link> {innersubmenuindex===1 ? <AiOutlineMinus className='absolute top-[10px] right-[14px] cursor-pointer' onClick={()=>openInnersubmenu(1)}/>:<LuPlus className='absolute top-[10px] right-[14px] cursor-pointer' onClick={()=>openInnersubmenu(1)}/>}
                                        { innersubmenuindex === 1 &&(
                                            <ul className='inner_sub-menu w-full pl-3'>
                                            <li className='list-none relative w-full mb-1'>
                                                <Link to="/" className='link w-full !text-start !justify-start !px-3 transition text-[14px]'>Smart Tablet</Link>
                                            </li>
                                            <li className='list-none relative w-full mb-1'>
                                                <Link to="/" className='link w-full !text-start !justify-start !px-3 transition text-[14px]'>Crepe T-Shirt</Link>
                                            </li>
                                            <li className='list-none relative w-full mb-1'>
                                                <Link to="/" className='link w-full !text-start !justify-start !px-3 transition text-[14px]'>Lether Watch</Link>
                                            </li>
                                            <li className='list-none relative w-full mb-1'>
                                                <Link to="/" className='link w-full !text-start !justify-start !px-3 transition text-[14px]'>Rolling Diamond</Link>
                                            </li>   
                                        </ul>
                                        )}
                                    </li>
                                </ul>
                            )}       
                    </li>
                    <li className='list-none flex items-center relative flex-col'>
                        <Link to="/" className='w-full'><Button className='w-full !text-start !justify-start !px-3 !text-black'>Fasion</Button> </Link>{submenuindex===2 ? <AiOutlineMinus className='absolute top-[10px] right-[14px] cursor-pointer' onClick={()=>opensubmenu(2)}/>:<LuPlus className='absolute top-[10px] right-[14px] cursor-pointer' onClick={()=>opensubmenu(2)}/>} 
                            { submenuindex === 2 &&(
                                <ul className='sub-menu  w-full pl-3'>
                                    <li className='list-none relative w-full'>
                                        <Link to="/" className='w-full'> <Button className='w-full !text-start !justify-start !px-3 !text-black'>Apparal </Button> </Link> {innersubmenuindex===2 ? <AiOutlineMinus className='absolute top-[10px] right-[14px] cursor-pointer' onClick={()=>openInnersubmenu(2)}/>:<LuPlus className='absolute top-[10px] right-[14px] cursor-pointer' onClick={()=>openInnersubmenu(2)}/>}
                                        { innersubmenuindex === 2 &&( 
                                            <ul className='inner_sub-menu w-full pl-3'>
                                            <li className='list-none relative w-full mb-1'>
                                                <Link to="/" className='link w-full !text-start !justify-start !px-3 transition text-[14px]'>Smart Tablet</Link>
                                            </li>
                                            <li className='list-none relative w-full mb-1'>
                                                <Link to="/" className='link w-full !text-start !justify-start !px-3 transition text-[14px]'>Crepe T-Shirt</Link>
                                            </li>
                                            <li className='list-none relative w-full mb-1'>
                                                <Link to="/" className='link w-full !text-start !justify-start !px-3 transition text-[14px]'>Lether Watch</Link>
                                            </li>
                                            <li className='list-none relative w-full mb-1'>
                                                <Link to="/" className='link w-full !text-start !justify-start !px-3 transition text-[14px]'>Rolling Diamond</Link>
                                            </li>   
                                        </ul>
                                        )}
                                    </li>
                                </ul>
                            )}       
                    </li>
                    <li className='list-none flex items-center relative flex-col'>
                        <Link to="/" className='w-full'><Button className='w-full !text-start !justify-start !px-3 !text-black'>Fasion</Button> </Link>{submenuindex===3 ? <AiOutlineMinus className='absolute top-[10px] right-[14px] cursor-pointer' onClick={()=>opensubmenu(3)}/>:<LuPlus className='absolute top-[10px] right-[14px] cursor-pointer' onClick={()=>opensubmenu(3)}/>} 
                            { submenuindex === 3 &&(
                                <ul className='sub-menu  w-full pl-3'>
                                    <li className='list-none relative w-full'>
                                        <Link to="/" className='w-full'> <Button className='w-full !text-start !justify-start !px-3 !text-black'>Apparal </Button> </Link> {innersubmenuindex===3 ? <AiOutlineMinus className='absolute top-[10px] right-[14px] cursor-pointer' onClick={()=>openInnersubmenu(3)}/>:<LuPlus className='absolute top-[10px] right-[14px] cursor-pointer' onClick={()=>openInnersubmenu(3)}/>}
                                        { innersubmenuindex === 3 &&(
                                            <ul className='inner_sub-menu w-full pl-3'>
                                            <li className='list-none relative w-full mb-1'>
                                                <Link to="/" className='link w-full !text-start !justify-start !px-3 transition text-[14px]'>Smart Tablet</Link>
                                            </li>
                                            <li className='list-none relative w-full mb-1'>
                                                <Link to="/" className='link w-full !text-start !justify-start !px-3 transition text-[14px]'>Crepe T-Shirt</Link>
                                            </li>
                                            <li className='list-none relative w-full mb-1'>
                                                <Link to="/" className='link w-full !text-start !justify-start !px-3 transition text-[14px]'>Lether Watch</Link>
                                            </li>
                                            <li className='list-none relative w-full mb-1'>
                                                <Link to="/" className='link w-full !text-start !justify-start !px-3 transition text-[14px]'>Rolling Diamond</Link>
                                            </li>   
                                        </ul>
                                        )}
                                    </li>
                                </ul>
                            )}       
                    </li>
                    <li className='list-none flex items-center relative flex-col'>
                        <Link to="/" className='w-full'><Button className='w-full !text-start !justify-start !px-3 !text-black'>Fasion</Button> </Link>{submenuindex===4 ? <AiOutlineMinus className='absolute top-[10px] right-[14px] cursor-pointer' onClick={()=>opensubmenu(4)}/>:<LuPlus className='absolute top-[10px] right-[14px] cursor-pointer' onClick={()=>opensubmenu(4)}/>} 
                            { submenuindex === 4 &&(
                                <ul className='sub-menu  w-full pl-3'>
                                    <li className='list-none relative w-full'>
                                        <Link to="/" className='w-full'> <Button className='w-full !text-start !justify-start !px-3 !text-black'>Apparal </Button> </Link> {innersubmenuindex===4 ? <AiOutlineMinus className='absolute top-[10px] right-[14px] cursor-pointer' onClick={()=>openInnersubmenu(4)}/>:<LuPlus className='absolute top-[10px] right-[14px] cursor-pointer' onClick={()=>openInnersubmenu(4)}/>}
                                        { innersubmenuindex === 4 &&(
                                            <ul className='inner_sub-menu w-full pl-3'>
                                            <li className='list-none relative w-full mb-1'>
                                                <Link to="/" className='link w-full !text-start !justify-start !px-3 transition text-[14px]'>Smart Tablet</Link>
                                            </li>
                                            <li className='list-none relative w-full mb-1'>
                                                <Link to="/" className='link w-full !text-start !justify-start !px-3 transition text-[14px]'>Crepe T-Shirt</Link>
                                            </li>
                                            <li className='list-none relative w-full mb-1'>
                                                <Link to="/" className='link w-full !text-start !justify-start !px-3 transition text-[14px]'>Lether Watch</Link>
                                            </li>
                                            <li className='list-none relative w-full mb-1'>
                                                <Link to="/" className='link w-full !text-start !justify-start !px-3 transition text-[14px]'>Rolling Diamond</Link>
                                            </li>   
                                        </ul>
                                        )}
                                    </li>
                                </ul>
                            )}       
                    </li>
                </ul>  
            </div>
        </Box>
    );
    return (
        <>
            <Drawer open={props.isOpenCatagorypanel} onClose={toggleDrawer(false)}>
            {DrawerList}
            </Drawer>
        </>
    );
}

export default CatagoryPanel;