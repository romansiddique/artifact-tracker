import React, { useEffect } from 'react';
import Banner from '../SharedPages/Banner';

const Root = () => {
  useEffect(() => {
    document.title = "Home"
  }, [])
  return (
    <div>
      <Banner></Banner>
    </div>
  );
};

export default Root;