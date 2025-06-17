import React, { useEffect } from 'react';
import Banner from '../SharedPages/Banner';
import FeaturedArtifact from '../SharedPages/FeaturedArtifact';

const Root = () => {
  useEffect(() => {
    document.title = "Home"
  }, [])
  return (
    <div>
      <Banner></Banner>
      <FeaturedArtifact></FeaturedArtifact>
    </div>
  );
};

export default Root;