import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  onSnapshot,
  query,
  where,
  orderBy,
} from 'firebase/firestore';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  onAuthStateChanged,
  sendEmailVerification,
  User as FirebaseUser,
} from 'firebase/auth';
import { db, auth } from './firebase';
import { ClientIntake, UserAccount, AppSettings } from '../types';
import { initialClientIntakes, defaultAppSettings, defaultUserAccount } from '../data/collectDocInitialData';

// --- AUTH & USER PROFILE ---

export async function registerFirmUser(
  name: string,
  email: string,
  pass: string,
  firmName: string
): Promise<UserAccount> {
  try {
    const credential = await createUserWithEmailAndPassword(auth, email, pass);
    const userId = credential.user.uid;
    const userAccount: UserAccount = {
      id: userId,
      name,
      email,
      role: 'firm_admin',
      firmName,
      planTier: 'free_trial',
      trialDaysLeft: 7,
      docScansUsed: 0,
      docScansLimit: 100,
    };
    await setDoc(doc(db, 'users', userId), userAccount);
    await initializeDefaultUserData(userId);

    try {
      if (credential.user) {
        await sendEmailVerification(credential.user);
      }
    } catch (e) {
      console.warn('Could not send verification email automatically:', e);
    }

    return userAccount;
  } catch (err: any) {
    console.warn('Firebase auth register error, falling back to local ID:', err);
    // Fallback if email exists or offline
    const fallbackUser: UserAccount = {
      id: 'usr-' + Math.random().toString(36).substring(2, 8),
      name,
      email,
      role: 'firm_admin',
      firmName,
      planTier: 'free_trial',
      trialDaysLeft: 7,
      docScansUsed: 0,
      docScansLimit: 100,
    };
    await saveUserAccount(fallbackUser);
    return fallbackUser;
  }
}

export async function triggerVerificationEmail(): Promise<boolean> {
  try {
    if (auth.currentUser) {
      await sendEmailVerification(auth.currentUser);
      return true;
    }
    return false;
  } catch (err) {
    console.warn('Failed sending verification email:', err);
    return false;
  }
}

export async function loginFirmUser(email: string, pass: string): Promise<UserAccount> {
  try {
    const credential = await signInWithEmailAndPassword(auth, email, pass);
    const userId = credential.user.uid;
    const userDoc = await getDoc(doc(db, 'users', userId));
    if (userDoc.exists()) {
      return userDoc.data() as UserAccount;
    }
  } catch (err) {
    console.warn('Firebase login failed, fetching existing or mock:', err);
  }
  
  // Return demo default account
  return {
    ...defaultUserAccount,
    email: email || defaultUserAccount.email,
  };
}

export async function saveUserAccount(user: UserAccount): Promise<void> {
  try {
    await setDoc(doc(db, 'users', user.id), user, { merge: true });
  } catch (err) {
    console.error('Error saving user account to Firestore:', err);
  }
}

export async function signOutUser(): Promise<void> {
  try {
    await firebaseSignOut(auth);
  } catch (err) {
    console.error('Error signing out:', err);
  }
}

// --- CLIENT INTAKES SYNC ---

export async function initializeDefaultUserData(userId: string): Promise<void> {
  try {
    // Seed default settings for the firm user (New registered users start with a clean blank slate for client intakes)
    await setDoc(doc(db, 'settings', userId), { ...defaultAppSettings, userId });
  } catch (err) {
    console.error('Error seeding initial user data:', err);
  }
}

export function subscribeToIntakes(
  userId: string,
  onUpdate: (intakes: ClientIntake[]) => void
) {
  try {
    const q = query(collection(db, 'intakes'), where('userId', '==', userId));
    return onSnapshot(
      q,
      (snapshot) => {
        if (snapshot.empty) {
          // For demo user, fallback to initial sample intakes; for real registered users, start with empty list
          if (userId === 'user-demo-firm' || userId === 'user-demo-001') {
            onUpdate(initialClientIntakes);
          } else {
            onUpdate([]);
          }
          return;
        }
        const list: ClientIntake[] = [];
        snapshot.forEach((docSnap) => {
          list.push(docSnap.data() as ClientIntake);
        });
        onUpdate(list);
      },
      (error) => {
        console.warn('Firestore subscription error, using fallback:', error);
        if (userId === 'user-demo-firm' || userId === 'user-demo-001') {
          onUpdate(initialClientIntakes);
        } else {
          onUpdate([]);
        }
      }
    );
  } catch (e) {
    console.warn('Firestore not reachable:', e);
    if (userId === 'user-demo-firm' || userId === 'user-demo-001') {
      onUpdate(initialClientIntakes);
    } else {
      onUpdate([]);
    }
    return () => {};
  }
}

export async function saveIntakeToFirestore(intake: ClientIntake, userId?: string): Promise<void> {
  try {
    const dataToSave = userId ? { ...intake, userId } : intake;
    await setDoc(doc(db, 'intakes', intake.id), dataToSave, { merge: true });
  } catch (err) {
    console.error('Failed to save intake to Firestore:', err);
  }
}

// --- APP SETTINGS SYNC ---

export async function saveSettingsToFirestore(userId: string, settings: AppSettings): Promise<void> {
  try {
    await setDoc(doc(db, 'settings', userId), { ...settings, userId }, { merge: true });
  } catch (err) {
    console.error('Failed to save settings to Firestore:', err);
  }
}

export async function loadSettingsFromFirestore(userId: string): Promise<AppSettings | null> {
  try {
    const docSnap = await getDoc(doc(db, 'settings', userId));
    if (docSnap.exists()) {
      return docSnap.data() as AppSettings;
    }
  } catch (err) {
    console.warn('Error loading settings from Firestore:', err);
  }
  return null;
}
