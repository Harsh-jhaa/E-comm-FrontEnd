import React from 'react';
import Hero from '../components/layout/Hero';
import GenderCollectionSection from '../components/products/GenderCollectionSection';
import NewArrivals from '../components/products/NewArrivals';
import ProductDetails from '../components/products/ProductDetails';
import ProductsGrid from '../components/products/ProductsGrid';
import FeaturedCollection from '../components/products/FeaturedCollection';
import Features from '../components/products/Features';

const Home = () => {
  const placeholderProducts = [
    {
      _id: '1',
      name: 'Classic T-Shirt',
      price: 29.99,
      images: [
        {
          url: 'https://picsum.photos/500/500?random=2',
          altText: 'Classic T-Shirt Image',
        },
      ],
    },
    {
      _id: '2',
      name: 'Classic T-Shirt',
      price: 29.99,
      images: [
        {
          url: 'https://picsum.photos/500/500?random=11',
          altText: 'Classic T-Shirt Image',
        },
      ],
    },
    ,
    {
      _id: '3',
      name: 'Classic T-Shirt',
      price: 29.99,
      images: [
        {
          url: 'https://picsum.photos/500/500?random=12',
          altText: 'Classic T-Shirt Image',
        },
      ],
    },
    ,
    {
      _id: '4',
      name: 'Classic T-Shirt',
      price: 29.99,
      images: [
        {
          url: 'https://picsum.photos/500/500?random=13',
          altText: 'Classic T-Shirt Image',
        },
      ],
    },
  ];

  return (
    <div>
      <Hero />
      <GenderCollectionSection />
      <NewArrivals />
      {/* best sellers */}
      <h2 className='text-3xl text-center font-bold mb-4'>Best Sellers</h2>
      <ProductDetails />
      <div className='container mx-auto'>
        <h2 className='text-3xl text-center font-bold mb-4'>
          Top Wear for Women
        </h2>
        <ProductsGrid products={placeholderProducts} />
      </div>
      <FeaturedCollection />
      <Features />
    </div>
  );
};

export default Home;
