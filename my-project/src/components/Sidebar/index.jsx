import React from 'react';
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import { FaAngleDown } from "react-icons/fa6";
import {Collapse} from 'react-collapse';
import { Button } from '@mui/material';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { FaAngleUp } from "react-icons/fa6";



const Sidebar = () => {
    const [isOpen, setIsOpen] = React.useState(true);
    const [isAvalibilityOpen, setIsAvalibilityOpen] = React.useState(true);
    const [isSizeOpen, setIsSizeOpen] = React.useState(true);

    return (
        <aside className='sidebar py-5'>
            <div className="box mb-5">
                <h3 className='mt-3 mb-3 text-[16px] font-[500] flex items-center w-full'>Product Catagories <Button  className="!w-[30px] !h-[30px] !min-w-[30px] !rounded-full !ml-auto !text-[black]" onClick={() => setIsOpen(!isOpen)}>{isOpen ? <FaAngleUp /> : <FaAngleDown />}</Button></h3>
                <Collapse isOpened={isOpen}>
                    <div className="scroll px-3 relative -left-[9px]">
                        <FormControlLabel control={<Checkbox size="small"/>} label="Fashion" className='w-full' />
                        <FormControlLabel control={<Checkbox size="small"/>} label="Electronics" className='w-full'/>
                        <FormControlLabel control={<Checkbox size="small"/>} label="Bags" className='w-full'/>
                        <FormControlLabel control={<Checkbox size="small"/>} label="Footware" className='w-full'/>
                        <FormControlLabel control={<Checkbox size="small"/>} label="Grocries" className='w-full'/>
                        <FormControlLabel control={<Checkbox size="small"/>} label="Beauty" className='w-full'/>
                        <FormControlLabel control={<Checkbox size="small"/>} label="Wellness" className='w-full'/>
                        <FormControlLabel control={<Checkbox size="small"/>} label="Jewellery" className='w-full'/>
                    </div>
                </Collapse>
            </div>

            <div className="box mb-5">
                <h3 className='mt-3 mb-3 text-[16px] font-[500] flex items-center w-full'>Avalibility<Button  className="!w-[30px] !h-[30px] !min-w-[30px] !rounded-full !ml-auto !text-[black]" onClick={() => setIsAvalibilityOpen(!isAvalibilityOpen)}>{isAvalibilityOpen ? <FaAngleUp /> : <FaAngleDown />}</Button></h3>
                <Collapse isOpened={isAvalibilityOpen}>
                    <div className="scroll px-3 relative -left-[9px]">
                        <FormControlLabel control={<Checkbox size="small"/>} label="Avalible" className='w-full' />
                        <FormControlLabel control={<Checkbox size="small"/>} label="In Stock" className='w-full'/>
                        <FormControlLabel control={<Checkbox size="small"/>} label="Not Available" className='w-full'/>
                    </div>
                </Collapse>
            </div>

            <div className="box mb-5">
                <h3 className='mt-3 mb-3 text-[16px] font-[500] flex items-center w-full'>Size<Button  className="!w-[30px] !h-[30px] !min-w-[30px] !rounded-full !ml-auto !text-[black]" onClick={() => setIsSizeOpen(!isSizeOpen)}>{isSizeOpen ? <FaAngleUp /> : <FaAngleDown />}</Button></h3>
                <Collapse isOpened={isSizeOpen}>
                    <div className="scroll px-3 relative -left-[9px]">
                        <FormControlLabel control={<Checkbox size="small"/>} label="Small" className='w-full' />
                        <FormControlLabel control={<Checkbox size="small"/>} label="Medium" className='w-full'/>
                        <FormControlLabel control={<Checkbox size="small"/>} label="Large" className='w-full'/>
                        <FormControlLabel control={<Checkbox size="small"/>} label="XL" className='w-full'/>
                        <FormControlLabel control={<Checkbox size="small"/>} label="XXL" className='w-full'/>
                    </div>
                </Collapse>
            </div>
        </aside>
    );
};

export default Sidebar;