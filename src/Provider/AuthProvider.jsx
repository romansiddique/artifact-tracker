import React, { useEffect, useState } from 'react';
import { auth } from '../firebase.config';
import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile } from 'firebase/auth';
import { AuthContex } from '../Contex/AuthContex';

const AuthProvider = ({children}) => {
  const provider = new GoogleAuthProvider();
  const [user, setUser] = useState(null)
  const [loading , setLoading] = useState(true)


  // create user with email and password
  const createUser = (email, password) => {
    return createUserWithEmailAndPassword(auth, email, password)
  }

  // sign in with google
  const googleSignIn = () => {
    setLoading(true)
    return signInWithPopup(auth, provider)
  }

  // update profile
  const updateUser = (updateData) => {
    return updateProfile(auth.currentUser, updateData)
  }

  // log in user with email and password
  const logIn = (email, password) => {
    setLoading(true)
    return signInWithEmailAndPassword(auth, email, password)
  }

  // on auth state change
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser)
      setLoading(false)
    })
    return () => {
      unsubscribe()
    }
  }, [])

  // log out
  const logOut = () => {
    return signOut(auth)
  }

  const userInfo = {
    createUser,
    logIn,
    googleSignIn,
    updateUser,
    user,
    setUser,
    logOut,
    loading,
    setLoading,
}
  return <AuthContex value={userInfo}>{ children}</AuthContex>;
};

export default AuthProvider;