import React, { createContext, useContext, useEffect, useState } from 'react';
import { auth } from './firebase';
import { onAuthStateChanged, signInWithPopup, GoogleAuthProvider, signOut, User } from 'firebase/auth';

interface AuthContextType {
  user: User | null;
  isOwner: boolean;
  editMode: boolean;
  setEditMode: (mode: boolean) => void;
  login: () => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  isOwner: false,
  editMode: false,
  setEditMode: () => {},
  login: async () => {},
  logout: async () => {},
});


const OWNER_EMAILS = ['ahmed.samir.elhussieny@gmail.com', 'a.s.elhussieny@gmail.com', 'a.elhussieny@outlook.com'];

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [editMode, setEditMode] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
      if (!u || (u.email && !OWNER_EMAILS.includes(u.email.toLowerCase()))) {
        setEditMode(false);
      }
    });
    return unsubscribe;
  }, []);

  const login = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error('Login failed', error);
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error('Logout failed', error);
    }
  };
  const isOwner = user?.email ? OWNER_EMAILS.includes(user.email.toLowerCase()) : false;
  return (
    <AuthContext.Provider value={{ user, isOwner, editMode, setEditMode, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
