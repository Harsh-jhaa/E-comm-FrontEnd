import { useState } from 'react';

import { Route, Routes } from 'react-router-dom';
import UserLayout from './components/layout/UserLayout';
import AdminLayout from './components/layout/AdminLayout';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import CollectionPage from './pages/CollectionPage';
import ProductDetails from './components/products/ProductDetails';
import Checkout from './components/cart/Checkout';

function App() {
  return (
    <Routes>
      <Route path='/' element={<UserLayout />}>
        {/*user layout*/}
        <Route index element={<Home />} />
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />
        <Route path='/profile' element={<Profile />} />
        <Route path='/collections/:collection' element={<CollectionPage />} />
        <Route path='/product/:id' element={<ProductDetails />} />
        <Route path='/checkout' element={<Checkout />} />
      </Route>
      <Route path='/admin' element={<AdminLayout />}>
        {/*admin layout*/}
      </Route>
    </Routes>
  );
}

export default App;
