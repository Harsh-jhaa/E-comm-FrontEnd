import React, { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

const FilterSidebar = () => {
  const [searchParams, setSearchParams] = useSearchParams(); // get the search params and change them without reloading the entire page

  const navigate = useNavigate();

  const [filters, setFilters] = React.useState({
    category: '',
    gender: '',
    color: '',
    size: [],
    brand: [],
    material: [],
    minPrice: 0,
    maxPrice: 100,
  });
  const [priceRange, setPriceRange] = React.useState([0, 100]);
  const categories = ['Top Wear', 'Bottom Wear'];
  const colors = [
    'Red',
    'Blue',
    'Green',
    'Yellow',
    'Orange',
    'Purple',
    'Pink',
    'Beige',
    'Navy',
  ];
  const sizes = ['S', 'M', 'L', 'XL', 'XXL'];
  const materials = [
    'Cotton',
    'Wool',
    'Lycra',
    'Polyester',
    'Denim',
    'Leather',
  ];
  const brands = [
    'Velvra',
    'UrbanMuse',
    'AstraMode',
    'CoutureLab',
    'Saffrona',
    'ModeVerse',
    'ThreadLoom',
    'NovaWear',
    'Ecliptica',
  ];
  const gender = ['Men', 'Women'];

  const handleFilterChange = (e) => {
    const { name, value, checked, type } = e.target;
    // console.log({ name, value, checked, type });
    let newFilters = { ...filters };
    if (type === 'checkbox') {
      if (checked) {
        // checked values ko rakho
        newFilters[name] = [...(newFilters[name] || []), value];
      } else {
        // unchecked value ke alawa sab rakho, uncheked value ko remove karo
        newFilters[name] = newFilters[name].filter((item) => item !== value);
      }
    } else {
      newFilters[name] = value;
    }
    setFilters(newFilters);
    console.log(newFilters);
    updateURLParams(newFilters);
  };

  useEffect(() => {
    const params = Object.fromEntries([...searchParams]); // converting searchParams to normal js object as searchParams is a urlSearchParams object not a js object, so we can't do searchParams.category
    setFilters({
      category: params.category || '',
      gender: params.gender || '',
      color: params.color || '',
      size: params.size ? params.size.split(',') : [],
      brand: params.brand ? params.brand.split(',') : [],
      material: params.material ? params.material.split(',') : [],
      minPrice: params.minPrice || 0,
      maxPrice: params.maxPrice || 100,
    });
    setPriceRange([params.minPrice || 0, params.maxPrice || 100]);
  }, [searchParams]);

  //   updating the url params based on the filters

  const updateURLParams = (newFilters) => {
    const params = new URLSearchParams(); // creating a urlSearchParams object from normal js object based on which the url params will be updated and searched on the url

    Object.keys(newFilters).forEach((key) => {
      if (Array.isArray(newFilters[key]) && newFilters[key].length > 0) {
        params.append(key, newFilters[key].join(','));
      } else if (newFilters[key]) {
        params.append(key, newFilters[key]);
      }
    });
    setSearchParams(params);
    navigate(`?${params.toString()}`); // ?category=Bottom+Wear&size=XS%2CS
  };

  const handlePriceChange = (e) => {
    const newPrice = e.target.value;
    setPriceRange([0, newPrice]);

    const newFilters = { ...filters, minPrice: 0, maxPrice: newPrice };
    setFilters(newFilters);
    updateURLParams(newFilters);
  };

  return (
    <div className='p-4'>
      <h3 className='text-xl font-medium text-gray-800 mb-4'>Filter</h3>

      {/* category filter */}
      <div className='mb-6'>
        <label className='block text-gray-600 font-medium mb-2'>Category</label>
        {categories.map((category) => (
          <div key={category} className='flex item-center mb-1'>
            <input
              type='radio'
              name='category'
              value={category}
              checked={filters.category === category}
              onChange={handleFilterChange}
              className='mr-2 h-4 w-4 text-blue-500 focus:ring-blue-400 border-gray-300'
            />
            <span className='text-gray-700'>{category}</span>
          </div>
        ))}
      </div>
      {/* gender filter */}
      <div className='mb-6'>
        <label className='block text-gray-600 font-medium mb-2'>Gender</label>
        {gender.map((gender) => (
          <div key={gender} className='flex item-center mb-1'>
            <input
              type='radio'
              name='gender'
              value={gender}
              checked={filters.gender === gender}
              onChange={handleFilterChange}
              className='mr-2 h-4 w-4 text-blue-500 focus:ring-blue-400 border-gray-300'
            />
            <span className='text-gray-700'>{gender}</span>
          </div>
        ))}
      </div>
      {/* color filter */}
      <div className='mb-6'>
        <label className='block text-gray-600 font-medium mb-2'>Color</label>
        <div className='flex flex-wrap gap-2'>
          {colors.map((color) => (
            <button
              name='color'
              value={color}
              onClick={handleFilterChange}
              className={`w-8 h-8 rounded-full border border-gray-300 cursor-pointer transition hover:scale-105 ${
                filters.color === color ? 'ring-2 ring-blue-500' : ''
              }`}
              key={color}
              style={{ backgroundColor: color.toLowerCase() }}
            ></button>
          ))}
        </div>
      </div>

      {/* size filter */}
      <div className='mb-6'>
        <label className='block text-gray-600 font-medium mb-'>Size</label>
        {sizes.map((size) => (
          <div key={size} className='flex items-center mb-1'>
            <input
              type='checkbox'
              name='size'
              value={size}
              checked={filters.size.includes(size)}
              onChange={handleFilterChange}
              className='mr-2 h-4 w-4 text-blue-500 focus:ring-blue-400 border-gray-300'
            />
            <span className='text-gray-700'>{size}</span>
          </div>
        ))}
      </div>

      {/* brands filter */}
      <div className='mb-6'>
        <label className='block text-gray-600 font-medium mb-'>Brand</label>
        {brands.map((brand) => (
          <div key={brand} className='flex items-center mb-1'>
            <input
              type='checkbox'
              name='brand'
              value={brand}
              onChange={handleFilterChange}
              checked={filters.brand.includes(brand)}
              className='mr-2 h-4 w-4 text-blue-500 focus:ring-blue-400 border-gray-300'
            />
            <span className='text-gray-700'>{brand}</span>
          </div>
        ))}
      </div>
      {/* materials filter */}
      <div className='mb-6'>
        <label className='block text-gray-600 font-medium mb-'>Material</label>
        {materials.map((material) => (
          <div key={material} className='flex items-center mb-1'>
            <input
              type='checkbox'
              name='material'
              value={material}
              onChange={handleFilterChange}
              checked={filters.material.includes(material)}
              className='mr-2 h-4 w-4 text-blue-500 focus:ring-blue-400 border-gray-300'
            />
            <span className='text-gray-700'>{material}</span>
          </div>
        ))}
      </div>

      {/* price range filter */}
      <div className='mb-8'>
        <label className='block text-gray-600 font-medium mb-2'>
          Price Range
        </label>
        <input
          type='range'
          name='priceRange'
          min={0}
          max={100}
          value={priceRange[1]}
          onChange={handlePriceChange}
          className='w-full h-2 bg-gray-300 rounded-lg appearance-none cursor-pointer'
        />
        <div className='flex justify-between text-gray-600 mt-2'>
          <span>$0</span>
          <span>${priceRange[1]}</span>
        </div>
      </div>
    </div>
  );
};

export default FilterSidebar;
