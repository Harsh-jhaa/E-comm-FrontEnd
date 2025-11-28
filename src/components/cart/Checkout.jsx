import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PaypalButton from './PaypalButton';

const cart = {
  products: [
    {
      name: 'Classic T-Shirt',
      price: 29.99,
      size: 'M',
      color: 'Red',
      image: ' https://picsum.photos/150?random=1',
    },
    {
      name: 'Classic Shirt',
      price: 59.99,
      size: 'S',
      color: 'Blue',
      image: ' https://picsum.photos/150?random=2',
    },
  ],
  totalPrice: 89.98,
};

const Checkout = () => {
  const navigate = useNavigate();
  const [checkoutId, setCheckoutId] = useState('');
  const [shippingAddress, setShippingAddress] = useState({
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    postalCode: '',
    country: '',
    phone: '',
  });

  const handleChekout = (e) => {
    e.preventDefault();
    setCheckoutId('1234');
  };

  const handlePaymentSuccess = (details) => {
    console.log({ details });
    navigate('/order-confirmation');
  };

  return (
    <div className='grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto py-10 px-6 tracking-tighter'>
      {/* left section */}

      <div className='bg-white rounded-lg p-6'>
        <h2 className='text-2xl uppercase mb-6'>Checkout</h2>
        <form onSubmit={handleChekout}>
          <h3 className='text-lg mb-4'>Contact Details</h3>
          <div className='mb-4'>
            <label className='block text-gray-700'>Email</label>
            <input
              type='email'
              value={'user@example.com'}
              disabled
              className='w-full p-2 border rounded'
            />
          </div>
          <h3 className='text-lg mb-4'>Delivery</h3>
          <div className='mb-4 grid grid-cols-2 gap-4'>
            {/* first name */}
            <div>
              <label htmlFor='' className='block text-gray-700'>
                First Name
              </label>
              <input
                type='text'
                required
                value={shippingAddress.firstName}
                onChange={(e) =>
                  setShippingAddress({
                    ...shippingAddress,
                    firstName: e.target.value,
                  })
                }
                className='w-full p-2 border rounded'
              />
            </div>
            {/* last name */}
            <div>
              <label htmlFor='' className='block text-gray-700'>
                Last Name
              </label>
              <input
                type='text'
                value={shippingAddress.lastName}
                onChange={(e) =>
                  setShippingAddress({
                    ...shippingAddress,
                    lastName: e.target.value,
                  })
                }
                className='w-full p-2 border rounded'
              />
            </div>
          </div>

          {/* address */}
          <div className='mb-4'>
            <label htmlFor='' className='block text-gray-700'>
              Address
            </label>
            <input
              type='text'
              value={shippingAddress.address}
              onChange={(e) =>
                setShippingAddress({
                  ...shippingAddress,
                  address: e.target.value,
                })
              }
              className='w-full p-2 border rounded'
              required
            />
          </div>
          <div
            className='mb-4 grid grid-cols-2 
            gap-4'
          >
            {/* city */}
            <div>
              <label htmlFor='' className='block text-gray-700'>
                City
              </label>
              <input
                type='text'
                required
                value={shippingAddress.city}
                onChange={(e) =>
                  setShippingAddress({
                    ...shippingAddress,
                    city: e.target.value,
                  })
                }
                className='w-full p-2 border rounded'
              />
            </div>
            {/* postal code */}
            <div>
              <label htmlFor='' className='block text-gray-700'>
                Postal Code
              </label>
              <input
                type='number'
                required
                value={shippingAddress.postalCode}
                onChange={(e) =>
                  setShippingAddress({
                    ...shippingAddress,
                    postalCode: e.target.value,
                  })
                }
                className='w-full p-2 border rounded'
              />
            </div>
          </div>

          {/* country */}
          <div className='mb-4'>
            <label htmlFor='' className='block text-gray-700'>
              Country
            </label>
            <input
              type='text'
              value={shippingAddress.country}
              onChange={(e) =>
                setShippingAddress({
                  ...shippingAddress,
                  country: e.target.value,
                })
              }
              className='w-full p-2 border rounded'
              required
            />
          </div>
          {/* phone */}
          <div className='mb-4'>
            <label htmlFor='' className='block text-gray-700'>
              Phone
            </label>
            <input
              type='tel'
              value={shippingAddress.phone}
              onChange={(e) =>
                setShippingAddress({
                  ...shippingAddress,
                  phone: e.target.value,
                })
              }
              className='w-full p-2 border rounded'
              required
            />
          </div>
          <div className='mt-6'>
            {!checkoutId ? (
              <button
                type='submit'
                className='w-full bg-black text-white py-3 rounded'
              >
                Continue to payment
              </button>
            ) : (
              <div>
                <h3 className='text-lg mb-4'>Pay with Paypal</h3>
                {/* paypal component/button */}

                <PaypalButton
                  onSuccess={handlePaymentSuccess}
                  onError={(err) =>
                    alert('Payment Failed, Try again after some time.')
                  }
                  amount={100}
                />
              </div>
            )}
          </div>
        </form>
      </div>
      {/* right section */}
      <div className='bg-gray-50 p-6 rounded-lg'>
        <h3 className='text-lg mb-4'>Order Summary</h3>
        <div className='border-t py-4 mb-4'>
          {cart.products.map((product, index) => (
            <div
              className='flex items-start justify-between py-2 border-b'
              key={index}
            >
              <div className='flex items-start'>
                <img
                  src={product.image}
                  alt={product.name}
                  className='w-20 h-2/4 object-cover mr-4'
                />
              </div>
              <div>
                <h3 className='text-md'>{product.name}</h3>
                <p className='text-gray-500'>Size: ${product.size}</p>
                <p className='text-gray-500'>Color: ${product.color}</p>
              </div>
              <p className='text-xl'>${product.price?.toLocaleString()}</p>
            </div>
          ))}
        </div>
        <div className='flex justify-between items-center text-lg mb-4'>
          <p>Subtotal</p>
          <p>${cart.totalPrice?.toLocaleString()}</p>
        </div>
        <div className='flex justify-between items-center text-lg'>
          <p>Shipping</p>
          <p>Free</p>
        </div>
        <div className='flex justify-between items-center text-2xl mt-4 border-t pt-4'>
          <p>Total</p>
          <p>${cart.totalPrice?.toLocaleString()}</p>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
