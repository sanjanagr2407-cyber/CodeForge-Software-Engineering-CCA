import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  User,
} from 'firebase/auth';
import {
  doc,
  onSnapshot,
  serverTimestamp,
  updateDoc,
  writeBatch,
} from 'firebase/firestore';
import { auth, db, googleProvider, handleFirestoreError, OperationType } from '../firebase';
import { JobLevel, UserAccount, UserPrivateInfo } from '../types';
import { sanitizeAndValidateSignup, SignupFormValues } from '../utils/firebaseValidation';

interface FirebaseContextValue {
  authReady: boolean;
  user: User | null;
  userAccount: UserAccount | null;
  privateInfo: UserPrivateInfo | null;
  authBusy: boolean;
  authError: string | null;
  clearAuthError: () => void;
  signInWithGoogle: () => Promise<void>;
  signUpWithEmail: (email: string, password: string, fullName: string) => Promise<void>;
  signInWithEmail: (email: string, password: string) => Promise<void>;
  sendPasswordReset: (email: string) => Promise<void>;
  signOutAccount: () => Promise<void>;
  saveUserSignup: (
    values: SignupFormValues,
    progressSnapshot: {
      xp: number;
      elo: number;
      streakDays: number;
      activePlan: 'starter' | 'pro' | 'team';
    }
  ) => Promise<void>;
  syncProgressToCloud: (stats: {
    xp: number;
    elo: number;
    streakDays: number;
    targetJobLevel: JobLevel;
    activePlan: 'starter' | 'pro' | 'team';
  }) => Promise<void>;
}

const FirebaseContext = createContext<FirebaseContextValue | null>(null);

function formatAuthError(err: unknown): string {
  const raw = err instanceof Error ? err.message : String(err);
  if (raw.includes('auth/operation-not-allowed')) {
    return 'Email/Password sign-in is not enabled in Firebase Console yet. Enable it under Authentication -> Sign-in method -> Email/Password, or use Google Sign-Up.';
  }
  if (raw.includes('auth/email-already-in-use')) {
    return 'An account with this email already exists. Switch to Sign In instead.';
  }
  if (raw.includes('auth/invalid-credential') || raw.includes('auth/wrong-password')) {
    return 'Invalid email or password. Please check your credentials and try again.';
  }
  if (raw.includes('auth/user-not-found')) {
    return 'No account was found for that email address.';
  }
  if (raw.includes('auth/too-many-requests')) {
    return 'Too many attempts. Please wait a moment and try again.';
  }
  if (raw.includes('auth/weak-password')) {
    return 'Password should be at least 6 characters long.';
  }
  if (raw.includes('auth/invalid-email')) {
    return 'Please enter a valid email address.';
  }
  return raw;
}

export const FirebaseProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [userAccount, setUserAccount] = useState<UserAccount | null>(null);
  const [privateInfo, setPrivateInfo] = useState<UserPrivateInfo | null>(null);
  const [authBusy, setAuthBusy] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
      if (!nextUser) {
        setUserAccount(null);
        setPrivateInfo(null);
      }
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    if (!authReady || !user) return;

    const userDocPath = `users/${user.uid}`;
    const unsubUser = onSnapshot(
      doc(db, 'users', user.uid),
      (snap) => {
        if (snap.exists()) {
          setUserAccount(snap.data() as UserAccount);
        } else {
          setUserAccount(null);
        }
      },
      (error) => {
        handleFirestoreError(error, OperationType.GET, userDocPath);
      }
    );

    const privateDocPath = `users/${user.uid}/private/info`;
    const unsubPrivate = onSnapshot(
      doc(db, 'users', user.uid, 'private', 'info'),
      (snap) => {
        if (snap.exists()) {
          setPrivateInfo(snap.data() as UserPrivateInfo);
        } else {
          setPrivateInfo(null);
        }
      },
      (error) => {
        handleFirestoreError(error, OperationType.GET, privateDocPath);
      }
    );

    return () => {
      unsubUser();
      unsubPrivate();
    };
  }, [authReady, user]);

  const signInWithGoogle = async () => {
    setAuthBusy(true);
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err: unknown) {
      setAuthError(formatAuthError(err));
      throw err;
    } finally {
      setAuthBusy(false);
    }
  };

  const signUpWithEmail = async (email: string, password: string, fullName: string) => {
    setAuthBusy(true);
    setAuthError(null);
    try {
      const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
      if (fullName.trim()) {
        await updateProfile(cred.user, { displayName: fullName.trim().slice(0, 80) });
      }
      setUser(auth.currentUser);
    } catch (err: unknown) {
      const msg = formatAuthError(err);
      setAuthError(msg);
      throw new Error(msg);
    } finally {
      setAuthBusy(false);
    }
  };

  const signInWithEmail = async (email: string, password: string) => {
    setAuthBusy(true);
    setAuthError(null);
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
    } catch (err: unknown) {
      const msg = formatAuthError(err);
      setAuthError(msg);
      throw new Error(msg);
    } finally {
      setAuthBusy(false);
    }
  };

  const sendPasswordReset = async (email: string) => {
    const trimmed = email.trim();
    if (!trimmed || !trimmed.includes('@')) {
      const msg = 'Please enter a valid email address to receive a reset link.';
      setAuthError(msg);
      throw new Error(msg);
    }
    setAuthBusy(true);
    setAuthError(null);
    try {
      await sendPasswordResetEmail(auth, trimmed);
    } catch (err: unknown) {
      const msg = formatAuthError(err);
      setAuthError(msg);
      throw new Error(msg);
    } finally {
      setAuthBusy(false);
    }
  };

  const signOutAccount = async () => {
    setAuthBusy(true);
    setAuthError(null);
    try {
      await signOut(auth);
    } finally {
      setAuthBusy(false);
    }
  };

  const saveUserSignup: FirebaseContextValue['saveUserSignup'] = async (
    values,
    progressSnapshot
  ) => {
    const activeUser = auth.currentUser || user;
    if (!activeUser) throw new Error('Please sign in before completing your profile.');

    const validation = sanitizeAndValidateSignup({
      ...values,
      email: activeUser.email || values.email,
    });
    if (!validation.valid) {
      throw new Error(validation.error || 'Invalid sign-up profile details.');
    }

    const { sanitized } = validation;
    const userRef = doc(db, 'users', activeUser.uid);
    const privateRef = doc(db, 'users', activeUser.uid, 'private', 'info');

    try {
      if (userAccount && privateInfo) {
        await updateDoc(userRef, {
          displayName: sanitized.displayName,
          role: sanitized.role,
          primaryLanguage: sanitized.primaryLanguage,
          targetJobLevel: sanitized.targetJobLevel,
          signupCompleted: true,
          updatedAt: serverTimestamp(),
        });
        await updateDoc(privateRef, {
          email: sanitized.email,
          phone: sanitized.phone,
          timezone: sanitized.timezone,
          updatedAt: serverTimestamp(),
        });
      } else {
        const batch = writeBatch(db);
        const now = serverTimestamp();
        if (!userAccount) {
          batch.set(userRef, {
            uid: activeUser.uid,
            displayName: sanitized.displayName,
            role: sanitized.role,
            primaryLanguage: sanitized.primaryLanguage,
            targetJobLevel: sanitized.targetJobLevel,
            activePlan: progressSnapshot.activePlan,
            xp: Math.max(0, Math.round(progressSnapshot.xp)),
            elo: Math.max(1000, Math.round(progressSnapshot.elo)),
            streakDays: Math.max(0, Math.round(progressSnapshot.streakDays)),
            signupCompleted: true,
            createdAt: now,
            updatedAt: now,
          });
        } else {
          batch.update(userRef, {
            displayName: sanitized.displayName,
            role: sanitized.role,
            primaryLanguage: sanitized.primaryLanguage,
            targetJobLevel: sanitized.targetJobLevel,
            signupCompleted: true,
            updatedAt: now,
          });
        }

        if (!privateInfo) {
          batch.set(privateRef, {
            uid: activeUser.uid,
            email: sanitized.email,
            phone: sanitized.phone,
            timezone: sanitized.timezone,
            createdAt: now,
            updatedAt: now,
          });
        } else {
          batch.update(privateRef, {
            email: sanitized.email,
            phone: sanitized.phone,
            timezone: sanitized.timezone,
            updatedAt: now,
          });
        }
        await batch.commit();
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `users/${activeUser.uid}`);
    }
  };

  const syncProgressToCloud: FirebaseContextValue['syncProgressToCloud'] = async (stats) => {
    const activeUser = auth.currentUser || user;
    if (!activeUser || !userAccount?.signupCompleted) return;
    const userRef = doc(db, 'users', activeUser.uid);
    try {
      await updateDoc(userRef, {
        xp: Math.max(0, Math.round(stats.xp)),
        elo: Math.max(1000, Math.round(stats.elo)),
        streakDays: Math.max(0, Math.round(stats.streakDays)),
        targetJobLevel: stats.targetJobLevel,
        activePlan: stats.activePlan,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `users/${activeUser.uid}`);
    }
  };

  return (
    <FirebaseContext.Provider
      value={{
        authReady,
        user,
        userAccount,
        privateInfo,
        authBusy,
        authError,
        clearAuthError: () => setAuthError(null),
        signInWithGoogle,
        signUpWithEmail,
        signInWithEmail,
        sendPasswordReset,
        signOutAccount,
        saveUserSignup,
        syncProgressToCloud,
      }}
    >
      {children}
    </FirebaseContext.Provider>
  );
};

export function useFirebase(): FirebaseContextValue {
  const ctx = useContext(FirebaseContext);
  if (!ctx) {
    throw new Error('useFirebase must be used inside a FirebaseProvider.');
  }
  return ctx;
}
