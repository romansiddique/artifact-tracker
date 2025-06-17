import React, { useEffect } from 'react';
import Banner from '../SharedPages/Banner';
import FeaturedArtifact from '../SharedPages/FeaturedArtifact';
import Accordium from '../SharedPages/Accordium';
import ReactCountUp from '../SharedPages/ReactCountUp';

const Root = () => {
  useEffect(() => {
    document.title = "Home"
  }, [])
  return (
    <div>
      <Banner></Banner>
      <FeaturedArtifact></FeaturedArtifact>
      <Accordium></Accordium>
      <ReactCountUp></ReactCountUp>
    </div>
  );
};

export default Root;