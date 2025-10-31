// Demo Authentication Context - No Firebase dependencies
import { 
  signInWithGoogle, 
  signInWithEmailAndPassword as demoSignIn,
  createUserWithEmailAndPassword as demoSignUp,
  signOut as demoSignOut
} from '@/services/googleAuth';
import React, { createContext, useContext, useState } from 'react';

interface DemoUser {
  uid: string;
  email: string;
  displayName: string;
  photoURL: string;
  emailVerified: boolean;
}

interface AuthContextType {
  user: DemoUser | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  signUp: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<DemoUser | null>(null);
  const [loading, setLoading] = useState(false);

  const signIn = async (email: string, password: string) => {
    try {
      setLoading(true);
      const demoUser = await demoSignIn(email, password);
      setUser(demoUser);
      console.log('Demo: User signed in successfully');
    } catch (error) {
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const signUp = async (email: string, password: string) => {
    try {
      setLoading(true);
      const newUser = await demoSignUp(email, password);
      setUser(newUser);
      console.log('Demo: User signed up successfully');
    } catch (error) {
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const signInWithGoogleHandler = async () => {
    try {
      setLoading(true);
      const googleUser = await signInWithGoogle();
      setUser(googleUser);
      console.log('Demo: Google sign-in successful');
    } catch (error) {
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      setLoading(true);
      await demoSignOut();
      setUser(null);
      console.log('Demo: User logged out');
    } catch (error) {
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const value: AuthContextType = {
    user,
    loading,
    signIn,
    signInWithGoogle: signInWithGoogleHandler,
    signUp,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
