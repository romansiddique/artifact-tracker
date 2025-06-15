import React from 'react';
import Navbar from '../Components/Navbar';
import { Outlet } from 'react-router';
import Footer from '../Components/Footer';


const MainLayout = () => {
  return (
    <div>
      <Navbar></Navbar>
      <div className='bg-[#f1efece5]'>
        <Outlet></Outlet>
      </div>
      <Footer></Footer>
    </div>
  );
};

export default MainLayout;