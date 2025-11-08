import React from 'react';
import { IoColorFill } from 'react-icons/io5';
import { RiDeleteBin3Fill } from 'react-icons/ri';

const CartContent = () => {
  const cartItems = [
    {
      id: 1,
      name: 'Classic T-Shirt',
      price: 29.99,
      quantity: 2,
      image: 'https://picsum.photos/200?random=1',
      color: 'Red',
      size: 'M',
    },
    {
      id: 2,
      name: 'Denim Jeans',
      price: 49.99,
      quantity: 1,
      image: 'https://picsum.photos/200?random=2',
      color: 'Blue',
      size: '32',
    },
    {
      id: 3,
      name: 'Hoodie',
      price: 39.99,
      quantity: 1,
      image: 'https://picsum.photos/200?random=3',
      color: 'Black',
      size: 'L',
    },
    {
      id: 4,
      name: 'Sneakers',
      price: 69.99,
      quantity: 1,
      image: 'https://picsum.photos/200?random=4',
      color: 'White',
      size: '9',
    },
    {
      id: 5,
      name: 'Cotton Shorts',
      price: 24.99,
      quantity: 3,
      image: 'https://picsum.photos/200?random=5',
      color: 'Gray',
      size: 'M',
    },
    {
      id: 6,
      name: 'Leather Jacket',
      price: 89.99,
      quantity: 1,
      image: 'https://picsum.photos/200?random=6 ',
      color: 'Brown',
      size: 'L',
    },
  ];

  return (
    <div>
      {cartItems.map((item, index) => (
        <div
          key={index}
          className='flex items-start justify-between py-4 border-b'
        >
          <div className='flex items-start'>
            <img
              src={item.image}
              alt={item.name}
              className='w-20 h-24 object-cover mr-4 rounded'
            />
            <div>
              <h3>{item.name}</h3>
              <p className='text-sm block text-gray-500'>
                size: {item.size} | color:{item.color}
              </p>
              <div className='flex items-center mt-2'>
                <button className='border flex items-center justify-center size-8 border-gray-400 rounded px-2 py-1 text-xl font-medium'>
                  -
                </button>
                <span className='mx-4'>{item.quantity}</span>
                <button className='border flex items-center justify-center size-8 border-gray-400 rounded px-2 py-1 text-xl font-medium'>
                  +
                </button>
              </div>
            </div>
          </div>
          <div className='flex flex-col items-end space-y-6'>
            <p className='font-medium'>${item.price}</p>
            <button>
              <RiDeleteBin3Fill className='h-6 w-6 mt-2 text-red-600' />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CartContent;
