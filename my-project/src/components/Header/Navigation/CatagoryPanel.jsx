import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import Divider from '@mui/material/Divider';
import { TbLayoutSidebarLeftCollapse } from "react-icons/tb";
import Button from '@mui/material/Button';
import { LuPlus } from "react-icons/lu";





const CatagoryPanel = (props) =>{

    const toggleDrawer = (newOpen) => () => {
        props.setIsOpenCatagoryPanel(newOpen);
    };

    const DrawerList = (
        <Box sx={{ width: 250 }} role="presentation" className='catagorypanel'>
            <h3 className='p-3 text-[20px] font-[500] flex items-center justify-between ' >Categories <TbLayoutSidebarLeftCollapse onClick={toggleDrawer(false)} className=' text-[20px]'/> </h3>
            <Divider />
            <div className="scroll">
                <ul className='w-full'>
                    <li className='list-none flex items-center relative '>
                        <Button className='w-full !text-start !justify-start !px-3 !text-black'>Fasion</Button> <LuPlus className='absolute top-[10px] right-[14px] cursor-pointer'/>
                            <ul className='sub-menu absolute top-[100%] left-[0%] w-full pl-3'>
                                <li className='list-none relative w-full'>
                                    <Button className='w-full !text-start !justify-start !px-3 !text-black'>Fasion</Button> <LuPlus className='absolute top-[10px] right-[14px] cursor-pointer'/>
                                </li>
                            </ul>   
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