import { createUserWithEmailAndPassword } from 'firebase/auth';
import React, { Children } from 'react';
import { auth } from '../firebase.config';
import { AuthContex } from '../Contex/AuthContex';

const AuthProvider = ({Children}) => {
  // create user
  const createUser = (email, password) => {
    return createUserWithEmailAndPassword(auth, email, password)
  }


  const userInfo = {
    createUser,
  }
  return <AuthContex value={userInfo}>{ Children}</AuthContex>;
};

export default AuthProvider;