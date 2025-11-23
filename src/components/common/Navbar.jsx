import React from 'react';
import { Link } from 'react-router-dom';
import {
  HiOutlineUser,
  HiOutlineShoppingBag,
  HiBars3BottomRight,
} from 'react-icons/hi2';
import Searchbar from './Searchbar';
import CartDrawer from '../layout/CartDrawer';
import { IoMdClose } from 'react-icons/io';

const Navbar = () => {
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const [navDrawerOpen, setNavDrawerOpen] = React.useState(false);

  const toggleNavDrawer = () => {
    setNavDrawerOpen(!navDrawerOpen);
  };

  const toggleDrawer = () => {
    setDrawerOpen(!drawerOpen);
  };
  return (
    <>
      <nav className='container mx-auto flex items-center justify-between py-4 px-10'>
        {/* left logo */}
        <div>
          <Link to='/' className='text-2xl font-medium'>
            Rabbit
          </Link>
        </div>
        {/* center - navigation links */}
        <div className='hidden md:flex space-x-6'>
          <Link
            to='/collections/all'
            className='text-gray-600 hover:text-black text-sm font-medium uppercase'
          >
            MEN
          </Link>
          <Link
            to='#'
            className='text-gray-600 hover:text-black text-sm font-medium uppercase'
          >
            WOMEN
          </Link>
          <Link
            to='#'
            className='text-gray-600 hover:text-black text-sm font-medium uppercase'
          >
            TOP WEAR
          </Link>
          <Link
            to='#'
            className='text-gray-600 hover:text-black text-sm font-medium uppercase'
          >
            BOTTOM WEAR
          </Link>
        </div>
        {/* right - Icons */}
        <div className='flex items-center space-x-4'>
          <Link to={'/profile'}>
            {/* user profile icon */}
            <HiOutlineUser className='w-6 h-6 text-gray-600 hover:text-black' />
          </Link>
          <button
            onClick={toggleDrawer}
            className='relative flex items-center justify-center'
          >
            {/* cart icon */}
            <HiOutlineShoppingBag className='w-6 h-6 text-gray-600 hover:text-black' />
            <span className='absolute -top-1 -right-2 bg-[var(--rabit-red)] text-white text-xs w-5 h-4 rounded-full px-2 py-0.5 flex items-center justify-center'>
              13
            </span>
          </button>
          {/* search */}
          <div className='overflow-hidden'>
            <Searchbar />
          </div>

          <button className='md:hidden flex items-center justify-center'>
            <HiBars3BottomRight
              onClick={toggleNavDrawer}
              className='w-6 h-6 text-gray-600 hover:text-black'
            />
          </button>
        </div>
      </nav>
      {/* cart drawer */}
      <CartDrawer drawerOpen={drawerOpen} toggleDrawer={toggleDrawer} />

      {/* mobile navigation drawer */}
      <div
        className={`fixed top-0 left-0 w-3/4 sm:w-1/2 md:w-1/3 h-full z-50 bg-white shadow-lg transform transition-transform duration-300 ${
          navDrawerOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className='flex justify-end p-4'>
          <button onClick={toggleNavDrawer}>
            <IoMdClose className='w-6 h-6 text-gray-600' />
          </button>
        </div>
        <div className='p-4'>
          <h2 className='text-xl font-semibold mb-4'>Menu</h2>
          <nav className='space-y-4'>
            <Link
              to={'/collections/all'}
              onClick={toggleNavDrawer}
              className='block text-gray-600 hover:text-black uppercase'
            >
              MEN
            </Link>
            <Link
              to={'#'}
              onClick={toggleNavDrawer}
              className='block text-gray-600 hover:text-black uppercase'
            >
              WOMEN
            </Link>
            <Link
              to={'#'}
              onClick={toggleNavDrawer}
              className='block text-gray-600 uppercase hover:text-black'
            >
              topwear
            </Link>
            <Link
              to={'#'}
              onClick={toggleNavDrawer}
              className='block text-gray-600 uppercase hover:text-black'
            >
              bottom Wear
            </Link>
          </nav>
        </div>
      </div>
    </>
  );
};

export default Navbar;
