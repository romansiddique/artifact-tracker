import React, {  use } from 'react';
import { AuthContex } from '../Contex/AuthContex';
import { Navigate, useLocation } from 'react-router';
import Loading from '../Components/Loading';

const PrivateRoute = ({children}) => {
  const { user, loading } = use(AuthContex)
  const goLocation = useLocation();
  // console.log(goLocation);

  if (loading) {
    return <Loading></Loading>
  }

  if (user) {
    return children
  }
  else {
    return <Navigate state={goLocation.pathname} to={'/login'}></Navigate>;
  }
  
};

export default PrivateRoute;