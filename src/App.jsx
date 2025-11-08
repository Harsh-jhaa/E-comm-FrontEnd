import { useState } from 'react';

import { Route, Routes } from 'react-router-dom';
import UserLayout from './components/layout/UserLayout';
import AdminLayout from './components/layout/AdminLayout';
import Home from './pages/Home';


function App() {
  return (
    
      <Routes>
        <Route path='/' element={<UserLayout />}>
          {/*user layout*/}
          <Route index element={<Home />}></Route>
        </Route>
        <Route path='/admin' element={<AdminLayout />}>
          {/*admin layout*/}
        </Route>
      </Routes>
    
  );
}

export default App;
