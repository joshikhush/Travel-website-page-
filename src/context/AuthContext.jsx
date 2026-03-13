import React, { createContext, useContext, useState, useEffect } from "react";
// 1. Import Firebase authentication tools
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  GoogleAuthProvider,
  signInWithPopup
} from "firebase/auth";
// 2. Import your personal Firebase 'auth' object
import { auth } from "../firebase";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // 3. Email & Password Sign Up
  const signup = (email, password) => {
    return createUserWithEmailAndPassword(auth, email, password);
  };

  // 4. Email & Password Sign In
  const login = (email, password) => {
    return signInWithEmailAndPassword(auth, email, password);
  };

  // 5. Google Sign In
  const loginWithGoogle = () => {
    const provider = new GoogleAuthProvider();
    return signInWithPopup(auth, provider);
  };

  // 6. Sign Out
  const logout = () => {
    return signOut(auth);
  };

  // 7. Listen for changes in the user's login state automatically!
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        // Firebase gives us the display name and email
        setUser({
          name: currentUser.displayName || currentUser.email.split("@")[0],
          email: currentUser.email
        });
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return (
    <AuthContext.Provider value={{ user, signup, login, loginWithGoogle, logout, isLoggedIn: !!user }}>
      {!loading && children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
