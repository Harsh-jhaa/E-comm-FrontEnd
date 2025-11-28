import React from 'react';

const checkOut = {
  _id: '1234',
  createdAt: new Date(),
  checkOutItems: [
    {
      productId: '1',
      name: 'Jacket',
      color: 'Blue',
      size: 'M',
      quantity: 2,
      price: 39.98,
      image: 'https://picsum.photos/150?random=1',
    },
    {
      productId: '2',
      name: ' Tee',
      color: 'Red',
      size: 'L',
      quantity: 1,
      price: 29.98,
      image: 'https://picsum.photos/150?random=2',
    },
    {
      productId: '3',
      name: 'Pant',
      color: 'Black',
      size: 'M',
      quantity: 3,
      price: 69.98,
      image: 'https://picsum.photos/150?random=3',
    },
  ],
  shippingAddress: {
    address: '123 Fashion Hub',
    city: 'New York',
    postalCode: '12345',
    country: 'USA',
  },
};

const OrderConfirmationPage = () => {
  const estimatedDeliveryDate = (createdAt) => {
    const orderDate = new Date(createdAt);

    orderDate.setDate(orderDate.getDate() + 8); // adding 8 days to the order date
    return orderDate.toLocaleDateString();
  };
  return (
    <div className='max-w-4xl mx-auto p-6 bg-white'>
      <h1 className='text-4xl font-bold text-center text-emerald-700 mb-8'>
        Thank You for Your Order!
      </h1>
      {checkOut && (
        <div className='p-6 rounded-lg border'>
          <div className='flex justify-between mb-20'>
            {/* order Id and date  */}
            <div>
              <h2 className='text-xl font-semi-bold'>
                Order ID: {checkOut._id}
              </h2>

              <p className='text-gray-500'>
                Order date: {new Date(checkOut.createdAt).toLocaleDateString()}
              </p>
            </div>

            {/* estimated delivery */}
            <div>
              <p className='text-emerald-700 text-sm'>
                Estimated Delivery: {estimatedDeliveryDate(checkOut.createdAt)}
              </p>
            </div>
          </div>
          {/* order items */}

          <div className='mb-20'>
            {checkOut.checkOutItems.map((item) => (
              <div className='flex items-center mb-4' key={item.productId}>
                <img
                  src={item.image}
                  alt={item.name}
                  className='w-16 h-16 object-cover rounded-md mr-4'
                />
                <div>
                  <h4 className='text-md font-semibold'>{item.name}</h4>
                  <p className='text-sm text-gray-500'>
                    {item.color} | {item.size}
                  </p>
                </div>
                <div className='ml-auto text-right'>
                  <p className='text-md'>${item.price}</p>
                  <p className='text-sm text-gray-500'>Qty: {item.quantity}</p>
                </div>
              </div>
            ))}
          </div>

          {/* payment and delivery info */}
          <div className='grid grid-cols-2 gap-8'>
            {/* payment info */}
            <div>
              <h4 className='text-lg font-semibold mb-2'>Payment</h4>

              <p className='text-gray-600'> PayPal</p>
            </div>
            {/* delivery info */}
            <div>
              <h4 className='text-lg font-semibold mb-2'>Delivery</h4>
              <p className='text-gray-600'>
                {checkOut.shippingAddress.address}
              </p>
              <p className='text-gray-600'>
                {checkOut.shippingAddress.city},{' '}
                {checkOut.shippingAddress.country}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderConfirmationPage;
