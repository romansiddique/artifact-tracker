import React from 'react';
import Navbar from '../../components/home/navbar/Navbar';
import Banner from '../../components/home/banner/banner';
import { Outlet } from 'react-router';
import Footer from '../../components/home/footer/Footer';

const HomeLayout = () => {
  return (
    <div>
      <Navbar></Navbar>
      <Outlet></Outlet>
      <Footer></Footer>
    </div>
  );
};

export default HomeLayout;