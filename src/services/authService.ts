import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  User as FirebaseUser,
  setPersistence,
  browserLocalPersistence,
} from 'firebase/auth';
import { doc, setDoc, getDoc, collection, query, where, getDocs } from 'firebase/firestore';
import { auth, firestore } from '../config/firebase';

export interface AuthUser {
  uid: string;
  email: string;
  name: string;
  role: 'retailer' | 'distributor-admin' | 'sales-rep' | 'warehouse' | 'accountant' | 'operations-manager' | 'distributor-owner' | 'driver';
  companyName: string;
  phone: string;
  avatar?: string;
  createdAt: string;
}

class AuthService {
  async register(
    email: string,
    password: string,
    userData: Omit<AuthUser, 'uid' | 'createdAt'>
  ): Promise<AuthUser> {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      const authUser: AuthUser = {
        uid: user.uid,
        email,
        createdAt: new Date().toISOString(),
        ...userData,
      };

      // Save user data to Firestore
      await setDoc(doc(firestore, 'users', user.uid), authUser);

      return authUser;
    } catch (error: any) {
      throw new Error(error.message || 'Registration failed');
    }
  }

  async login(email: string, password: string): Promise<AuthUser> {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // Get user data from Firestore
      const userDoc = await getDoc(doc(firestore, 'users', user.uid));

      if (!userDoc.exists()) {
        throw new Error('User profile not found');
      }

      return userDoc.data() as AuthUser;
    } catch (error: any) {
      throw new Error(error.message || 'Login failed');
    }
  }

  async logout(): Promise<void> {
    try {
      await signOut(auth);
    } catch (error: any) {
      throw new Error(error.message || 'Logout failed');
    }
  }

  async getCurrentUser(): Promise<AuthUser | null> {
    return new Promise((resolve) => {
      auth.onAuthStateChanged(async (user) => {
        if (user) {
          const userDoc = await getDoc(doc(firestore, 'users', user.uid));
          if (userDoc.exists()) {
            resolve(userDoc.data() as AuthUser);
          } else {
            resolve(null);
          }
        } else {
          resolve(null);
        }
      });
    });
  }

  async updateUserProfile(uid: string, updates: Partial<AuthUser>): Promise<void> {
    try {
      await setDoc(doc(firestore, 'users', uid), updates, { merge: true });
    } catch (error: any) {
      throw new Error(error.message || 'Update failed');
    }
  }
}

export default new AuthService();
