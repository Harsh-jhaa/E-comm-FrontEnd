import React from 'react';
import { HiMagnifyingGlass, HiMiniXMark } from 'react-icons/hi2';

const Searchbar = () => {
  const [searchTerm, setSearchTerm] = React.useState('');
  const [isOpen, setIsOpen] = React.useState(false);

  const handleSearchToggle = () => {
    setIsOpen(!isOpen);
  };
  const handleSearch = (e) => {
    e.preventDefault();
    //perform search action with searchTerm
    console.log('Searching for:', searchTerm);
    setIsOpen(false);
    setSearchTerm('');
  };

  return (
    <div
      className={`flex items-center justify-center w-full transition-all duration-300 ${
        isOpen
          ? 'absolute top-0 left-0 right-0 w-full h-24 bg-white z-50'
          : 'w-auto'
      }`}
    >
      {isOpen ? (
        <form
          onSubmit={handleSearch}
          className='w-full relative items-center flex justify-center '
        >
          <div className='relative w-1/2'>
            {/* search input area */}
            <input
              type='text'
              placeholder='Search'
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className='bg-gray-100  px-4 py-2 pl-2 pr-12 rounded-lg focus:outline-none w-full placeholder:text-gray-600'
            />
            <button
              type='submit'
              className='hover:text-gray-800 text-gray-600  absolute right-3 top-1/2 transform -translate-y-1/2'
            >
              <HiMagnifyingGlass className='w-6 h-6 ' />
            </button>
          </div>
          <button
            type='button'
            onClick={handleSearchToggle}
            className='absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-600 hover:text-gray-800'
          >
            <HiMiniXMark className='w-6 h-6' />
          </button>
        </form>
      ) : (
        <button
          onClick={handleSearchToggle}
          className='flex items-center justify-center'
        >
          <HiMagnifyingGlass className='w-6 h-6 text-gray-600 hover:text-black ' />
        </button>
      )}
    </div>
  );
};

export default Searchbar;
