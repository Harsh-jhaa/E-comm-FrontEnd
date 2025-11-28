import React from 'react';
import { IoMdClose } from 'react-icons/io';
import CartContent from '../cart/CartContent';
import { useNavigate } from 'react-router-dom';
const CartDrawer = ({ drawerOpen, toggleDrawer }) => {
  const navigate = useNavigate();
  const handleCheckoutButton = () => {
    navigate('/checkout');
    toggleDrawer();
  };
  return (
    <div
      className={`fixed top-0 right-0 w-3/4 sm:w-1/2 md:w-[30rem] z-50 h-full bg-white shadow-lg transform transition-transform duration-300 ${
        drawerOpen ? 'translate-x-0' : 'translate-x-full'
      }`}
    >
      {/* close Button */}
      <div className='flex justify-end p-4'>
        <button onClick={toggleDrawer}>
          <IoMdClose className='w-6 h-6 text-gray-600' />
        </button>
      </div>
      {/* cart content with scrollable area */}
      <div className='grow p-4 overflow-y-auto '>
        <h2 className='text-xl  font-semibold mb-4'>Your cart</h2>
        {/* component for cart items */}
        <CartContent />
      </div>

      {/* checkout button and area */}
      <div className='p-4 w-full  bg-white fixed bottom-0'>
        <button
          onClick={handleCheckoutButton}
          className='bg-black w-full rounded-lg transition font-semibold hover:bg-gray-800 py-3 text-white'
        >
          Checkout
        </button>
        <p className='text-sm tracking-tighter text-gray-500 mt-2 text-center'>
          Shipping, taxes, and discount codes calculated at checkout.
        </p>
      </div>
    </div>
  );
};

export default CartDrawer;
