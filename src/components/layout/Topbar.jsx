import React from 'react';
import { TbBrandMeta } from 'react-icons/tb';
import { IoLogoInstagram } from 'react-icons/io5';
import { RiTwitterXLine } from 'react-icons/ri';
import { Link } from 'react-router-dom';
const Topbar = () => {
  return (
    <div className='bg-[var(--rabit-red)] text-white px-10'>
      <div className='container mx-auto flex justify-between items-center py-3'>
        <div className='hidden md:flex items-center space-x-4'>
          <a href='#' className='hover:text-gray-300'>
            <TbBrandMeta className='w-5 h-5' />
          </a>
          <a href='#' className='hover:text-gray-300'>
            <IoLogoInstagram className='w-4 h-5' />
          </a>
          <a href='#' className='hover:text-gray-300'>
            <RiTwitterXLine className='w-4 h-4' />
          </a>
        </div>
        <div className='text-sm text-center grow'>
          <span>We ship world wide - Fast and reliable shipping!</span>
        </div>
        <div className='text-sm hidden md:block'>
          <a href='tel:+1234567890' className='hover:text-gray-300'>
            +1 (234) 567-890
          </a>
        </div>
      </div>
    </div>
  );
};

export default Topbar;
