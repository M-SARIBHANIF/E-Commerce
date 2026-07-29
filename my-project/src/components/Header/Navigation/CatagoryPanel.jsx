import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import Divider from '@mui/material/Divider';
import { TbLayoutSidebarLeftCollapse } from "react-icons/tb";
import CatagoryCollapse from '../../CatagoryCollapse';

const CatagoryPanel = (props) =>{
    const toggleDrawer = (newOpen) => () => {
        props.setIsOpenCatagoryPanel(newOpen);
    };

    const DrawerList = (
        <Box sx={{ width: 250 }} role="presentation" className='catagorypanel'>
            <h3 className='p-3 text-[20px] font-[500] flex items-center justify-between ' >Categories <TbLayoutSidebarLeftCollapse onClick={toggleDrawer(false)} className=' text-[20px]'/> </h3>
            <Divider />
            <CatagoryCollapse/>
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