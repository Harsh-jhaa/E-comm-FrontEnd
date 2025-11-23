import React, { useEffect } from 'react';
import { useState } from 'react';
import { FaFilter } from 'react-icons/fa';
import FilterSidebar from '../components/products/FilterSidebar';
import SortOptions from '../components/products/SortOptions';
import ProductsGrid from '../components/products/ProductsGrid';
const CollectionPage = () => {
  const [products, setProducts] = useState([]);
  const sideBarRef = React.useRef(null);
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);

  const toggleSidebarOpen = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const handleClickOutside = (e) => {
    if (sideBarRef.current && !sideBarRef.current.contains(e.target)) {
      setIsSidebarOpen(false);
    }
  };

  useEffect(() => {
    //    add event listener for clicks
    document.addEventListener('mousedown', handleClickOutside);
    // cleanup the event listener
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    setTimeout(() => {
      const fetchedProducts = [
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
        {
          _id: '5',
          name: 'Classic T-Shirt',
          price: 29.99,
          images: [
            {
              url: 'https://picsum.photos/500/500?random=15',
              altText: 'Classic T-Shirt Image',
            },
          ],
        },
        {
          _id: '6',
          name: 'Classic T-Shirt',
          price: 29.99,
          images: [
            {
              url: 'https://picsum.photos/500/500?random=16',
              altText: 'Classic T-Shirt Image',
            },
          ],
        },
        {
          _id: '7',
          name: 'Classic T-Shirt',
          price: 29.99,
          images: [
            {
              url: 'https://picsum.photos/500/500?random=17',
              altText: 'Classic T-Shirt Image',
            },
          ],
        },
      ];
      setProducts(fetchedProducts);
    }, 1000);
  }, []);
  return (
    <div className='flex flex-col lg:flex-row'>
      {/* mobile filter button */}
      <button
        onClick={toggleSidebarOpen}
        className='lg:hidden border p-2 flex justify-center item-center'
      >
        <FaFilter className='mr-2' />
        Filters
      </button>
      {/* filter sidebar */}
      <div
        ref={sideBarRef}
        className={`${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } fixed inset-y-0 z-50 left-0 w-64 bg-white overflow-auto transition-transform duration-300 lg:static lg:translate-x-0 `}
      >
        <FilterSidebar />
      </div>
      <div className='grow p-4'>
        <h2 className='text-2xl uppercase mb-4'>All Collection</h2>
        {/* sort options */}
        <SortOptions />
        {/* product grid */}
        <ProductsGrid products={products} />
      </div>
    </div>
  );
};

export default CollectionPage;
