import React, { useEffect } from 'react';
import { FiChevronRight } from 'react-icons/fi';
import { FiChevronLeft } from 'react-icons/fi';
import { Link } from 'react-router-dom';
const NewArrivals = () => {
  const scrollRef = React.useRef(null);
  const [isDragging, setIsDragging] = React.useState(false);
  const [startX, setStartX] = React.useState(0);
  const [scrollLeft, setScrollLeft] = React.useState(false);
  const [canScrollLeft, setCanScrollLeft] = React.useState(false);
  const [canScrollRight, setCanScrollRight] = React.useState(true);
  const newArrivals = [
    {
      _id: '1',
      name: 'Classic Hoodie',
      price: 29.99,
      images: [
        {
          url: 'https://picsum.photos/500/500?random=11',
          altText: 'Classic Hoodie Image',
        },
      ],
    },
    {
      _id: '2',
      name: 'Denim Jacket',
      price: 59.99,
      images: [
        {
          url: 'https://picsum.photos/500/500?random=12',
          altText: 'Denim Jacket Image',
        },
      ],
    },
    {
      _id: '3',
      name: 'Casual Sneakers',
      price: 49.99,
      images: [
        {
          url: 'https://picsum.photos/500/500?random=13',
          altText: 'Casual Sneakers Image',
        },
      ],
    },
    {
      _id: '4',
      name: 'Leather Backpack',
      price: 79.99,
      images: [
        {
          url: 'https://picsum.photos/500/500?random=14',
          altText: 'Leather Backpack Image',
        },
      ],
    },
    {
      _id: '5',
      name: 'Cotton T-Shirt',
      price: 19.99,
      images: [
        {
          url: 'https://picsum.photos/500/500?random=15',
          altText: 'Cotton T-Shirt Image',
        },
      ],
    },
    {
      _id: '6',
      name: 'Sports Watch',
      price: 89.99,
      images: [
        {
          url: 'https://picsum.photos/500/500?random=16',
          altText: 'Sports Watch Image',
        },
      ],
    },
    {
      _id: '7',
      name: 'Aviator Sunglasses',
      price: 39.99,
      images: [
        {
          url: 'https://picsum.photos/500/500?random=17',
          altText: 'Aviator Sunglasses Image',
        },
      ],
    },
    {
      _id: '8',
      name: 'Woolen Scarf',
      price: 24.99,
      images: [
        {
          url: 'https://picsum.photos/500/500?random=18',
          altText: 'Woolen Scarf Image',
        },
      ],
    },
  ];

  const handleMouseDown = (e) => {
    setIsDragging(true);
    setStartX(e.pageX - scrollRef.current.offsetLeft);
    setScrollLeft(scrollRef.current.scrollLeft);
  };
  const handleMouseMove = (e) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = x - startX;
    scrollRef.current.scrollLeft = scrollLeft - walk;
  };
  const handleMouseUpOrLeave = () => {
    setIsDragging(false);
  };

  const scroll = (direction) => {
    const scrollAmount = direction === 'left' ? -300 : 300;
    scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  };

  const updateScrollButtons = () => {
    const container = scrollRef.current;
    if (container) {
      const leftScroll = container.scrollLeft;
      const rightScrollable =
        container.scrollLeft + container.clientWidth >= container.scrollWidth;

      setCanScrollRight(!rightScrollable);

      setCanScrollLeft(leftScroll > 0);
    }
  };

  useEffect(() => {
    const container = scrollRef.current;
    if (container) {
      container.addEventListener('scroll', updateScrollButtons);
      updateScrollButtons();
      return () => container.removeEventListener('scroll', updateScrollButtons);
    }
  }, []);

  return (
    <section className='py-16 px-4 lg:px-0'>
      <div className='container mx-auto text-center mb-10 relative'>
        <h2 className='text-3xl font-bold mb-4'>Explore New Arrivals</h2>
        <p className='text-lg text-gray-600 mb-8'>
          Discover the largest styles straight off the runway, freshly added to
          keep your wardrobe on the cutting edge of fashion.
        </p>
        {/* Scroll buttons */}
        <div className='absolute right-0 bottom-[-30px] flex space-x-2'>
          <button
            onClick={() => scroll('left')}
            disabled={!canScrollLeft}
            className={`p-2 rounded border ${
              canScrollLeft
                ? 'bg-white text-gray-700'
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
          >
            <FiChevronLeft className='text-2xl' />
          </button>
          <button
            onClick={() => scroll('right')}
            disabled={!canScrollRight}
            className={`p-2 rounded border ${
              canScrollRight
                ? 'bg-white text-gray-700'
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
          >
            <FiChevronRight className={`text-2xl `} />
          </button>
        </div>
      </div>
      {/* scrollable content */}

      <div
        ref={scrollRef}
        className={`container mx-auto overflow-x-scroll flex space-x-6 relative px-4 lg:px-4 ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
        onMouseDown={handleMouseDown}
        onMouseLeave={handleMouseUpOrLeave}
        onMouseUp={handleMouseUpOrLeave}
        onMouseMove={handleMouseMove}
      >
        {newArrivals.map((item) => (
          <div
            key={item._id}
            className='min-w-full sm:min-w-[50%] lg:min-w-[30%] relative'
          >
            <img
              src={item.images[0]?.url}
              alt={item.images[0]?.altText}
              className='h-[500px] w-full object-cover rounded-lg'
              draggable={false}
            />
            <div className='absolute bottom-0 left-0 right-0 bg-opacity-50 backdrop-blur-sm p-4 rounded-b-lg text-white'>
              <Link to={`/product/${item._id}`} className='block'>
                <h4 className='font-medium'>{item.name}</h4>
                <p className='mt-1'>${item.price}</p>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default NewArrivals;
