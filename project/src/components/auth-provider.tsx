"use client";
import {
  type ReactNode,
  createContext,
  useState,
  useCallback,
  useMemo,
  useEffect,
} from 'react';
import type { User as FirebaseUser } from 'firebase/auth';
import {
  GoogleAuthProvider,
  signInWithPopup,
  onAuthStateChanged,
  signOut,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile
} from 'firebase/auth';
import { doc, setDoc, getDoc, onSnapshot } from 'firebase/firestore';

import { useFirebase } from '@/hooks/use-firebase';
import type { User, UserRole } from '@/lib/data';

const GUEST_USER: User = { id: 'guest', name: 'Guest', email: '', role: 'guest', createdAt: '' };

interface AuthContextType {
  user: User;
  loginWithEmail: (email: string, pass: string) => Promise<void>;
  signupWithEmail: (email: string, pass: string, name: string) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  logout: () => void;
  updateUser: (data: Partial<Omit<User, 'id' | 'role' | 'email'>>) => Promise<void>;
  isAuthenticated: boolean;
  loading: boolean;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

async function createUserInFirestore(
  db: any,
  firebaseUser: FirebaseUser,
  role: UserRole = 'customer',
  additionalData: Partial<User> = {}
) {
  const userRef = doc(db, 'users', firebaseUser.uid);
  const userSnap = await getDoc(userRef);

  if (!userSnap.exists()) {
    const { displayName, email, providerData } = firebaseUser;
    const createdAt = new Date().toISOString();
    const signInProvider = providerData.length > 0 ? providerData[0].providerId : 'password';


    const newUser: User = {
      id: firebaseUser.uid,
      name: displayName || additionalData.name || 'Anonymous',
      email: email || '',
      role: role,
      createdAt: createdAt,
      phone: additionalData.phone || '',
      address: additionalData.address || '',
      signInProvider: signInProvider,
    };
    await setDoc(userRef, newUser);
    return newUser;
  }
  return userSnap.data() as User;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const { auth, db } = useFirebase();
  const [currentUser, setCurrentUser] = useState<User>(GUEST_USER);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!auth || !db) return;

    let userDocUnsubscribe: (() => void) | null = null;

    const onAuthChange = onAuthStateChanged(auth, async (firebaseUser) => {
      // Unsubscribe from previous user's document listener
      if (userDocUnsubscribe) {
        userDocUnsubscribe();
        userDocUnsubscribe = null;
      }
      
      if (firebaseUser) {
        const userDocRef = doc(db, 'users', firebaseUser.uid);
        
        // Set up a real-time listener for the user document
        userDocUnsubscribe = onSnapshot(userDocRef, 
          (doc) => {
            if (doc.exists()) {
              setCurrentUser(doc.data() as User);
            } else {
              // This case handles users that exist in Auth but not Firestore yet.
              // It's less likely to happen with the real-time listener but good as a fallback.
              createUserInFirestore(db, firebaseUser).then(setCurrentUser);
            }
            setLoading(false);
          },
          (error) => {
            console.error("Error listening to user document:", error);
            // Handle error, maybe sign out user
            setCurrentUser(GUEST_USER);
            setLoading(false);
          }
        );

      } else {
        setCurrentUser(GUEST_USER);
        setLoading(false);
      }
    });

    return () => {
      onAuthChange(); // Unsubscribe from onAuthStateChanged
      if (userDocUnsubscribe) {
        userDocUnsubscribe(); // Unsubscribe from Firestore listener
      }
    };
  }, [auth, db]);

  const loginWithGoogle = useCallback(async () => {
    if (!auth || !db) throw new Error("Firebase not initialized");
    const provider = new GoogleAuthProvider();
    const result = await signInWithPopup(auth, provider);
    await createUserInFirestore(db, result.user);
  }, [auth, db]);

  const signupWithEmail = useCallback(async (email: string, pass: string, name: string) => {
    if (!auth || !db) throw new Error("Firebase not initialized");
    const userCredential = await createUserWithEmailAndPassword(auth, email, pass);
    await updateProfile(userCredential.user, { displayName: name });
    await createUserInFirestore(db, userCredential.user, 'customer', { name });
  }, [auth, db]);

  const loginWithEmail = useCallback(async (email: string, pass: string) => {
    if (!auth) throw new Error("Firebase not initialized");
    await signInWithEmailAndPassword(auth, email, pass);
  }, [auth]);

  const logout = useCallback(async () => {
    if (!auth) return;
    await signOut(auth);
    setCurrentUser(GUEST_USER);
  }, [auth]);

  const updateUser = useCallback(async (data: Partial<Omit<User, 'id' | 'role' | 'email'>>) => {
    if (!db || currentUser.role === 'guest') return;
    const userRef = doc(db, 'users', currentUser.id);
    await setDoc(userRef, data, { merge: true });
    // No need to call setCurrentUser here anymore, the real-time listener will handle it.
  }, [db, currentUser]);

  const isAuthenticated = useMemo(() => currentUser.role !== 'guest', [currentUser]);

  const value = useMemo(() => ({
    user: currentUser,
    loginWithEmail,
    signupWithEmail,
    loginWithGoogle,
    logout,
    updateUser,
    isAuthenticated,
    loading,
  }), [currentUser, loginWithEmail, signupWithEmail, loginWithGoogle, logout, updateUser, isAuthenticated, loading]);

  if (loading && !isAuthenticated) {
     return null; // Or a global loading spinner
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}
