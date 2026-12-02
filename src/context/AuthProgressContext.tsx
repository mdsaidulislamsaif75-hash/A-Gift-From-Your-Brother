import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import {
  User,
  onAuthStateChanged,
  signInWithPopup,
  signOut as firebaseSignOut,
} from 'firebase/auth';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  where,
} from 'firebase/firestore';
import {
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
} from '../firebase';

export type WishCategory = 'cake_wish' | 'dua_note' | 'memory_note';

export interface SavedWish {
  id: string;
  uid: string;
  wishText: string;
  category: WishCategory;
  createdAt?: Timestamp;
}

export interface ProgressState {
  openedEnvelopes: string[];
  likedTraits: string[];
  wishMade: boolean;
  cakeCut: boolean;
  giftOpened: boolean;
}

interface AuthProgressContextValue {
  user: User | null;
  authReady: boolean;
  authError: string | null;
  signingIn: boolean;
  progress: ProgressState;
  wishes: SavedWish[];
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
  markEnvelopeOpened: (id: string) => Promise<void>;
  toggleTraitLike: (id: string) => Promise<void>;
  setWishMade: () => Promise<void>;
  setCakeCut: () => Promise<void>;
  setGiftOpened: () => Promise<void>;
  saveWishNote: (wishText: string, category: WishCategory) => Promise<boolean>;
  deleteWishNote: (wishId: string) => Promise<void>;
}

const DEFAULT_PROGRESS: ProgressState = {
  openedEnvelopes: [],
  likedTraits: [],
  wishMade: false,
  cakeCut: false,
  giftOpened: false,
};

const AuthProgressContext = createContext<AuthProgressContextValue | null>(null);

export function AuthProgressProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [profileReady, setProfileReady] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [signingIn, setSigningIn] = useState(false);
  const [progress, setProgress] = useState<ProgressState>(DEFAULT_PROGRESS);
  const [wishes, setWishes] = useState<SavedWish[]>([]);

  const progressRef = useRef<ProgressState>(DEFAULT_PROGRESS);
  progressRef.current = progress;

  const ensureUserProfile = useCallback(async (u: User) => {
    if (!db) {
      setProfileReady(true);
      return;
    }
    const firestore = db;
    const userPath = `users/${u.uid}`;
    const userRef = doc(firestore, 'users', u.uid);
    try {
      const snap = await getDoc(userRef);
      const safeDisplayName =
        (u.displayName || 'Mawa').trim().slice(0, 100) || 'Mawa';
      const safePhoto = u.photoURL ? u.photoURL.slice(0, 500) : undefined;

      if (!snap.exists()) {
        const profilePayload: Record<string, unknown> = {
          uid: u.uid,
          displayName: safeDisplayName,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        };
        if (safePhoto) {
          profilePayload.photoURL = safePhoto;
        }
        await setDoc(userRef, profilePayload);
      }

      const progressRefDoc = doc(firestore, 'users', u.uid, 'progress', 'main');
      const progressSnap = await getDoc(progressRefDoc);
      if (!progressSnap.exists()) {
        const current = progressRef.current;
        await setDoc(progressRefDoc, {
          uid: u.uid,
          openedEnvelopes: current.openedEnvelopes.slice(0, 10),
          likedTraits: current.likedTraits.slice(0, 10),
          wishMade: current.wishMade,
          cakeCut: current.cakeCut,
          giftOpened: current.giftOpened,
          updatedAt: serverTimestamp(),
        });
      }
      setProfileReady(true);
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, userPath);
    }
  }, []);

  useEffect(() => {
    if (!auth) {
      setAuthReady(true);
      return;
    }
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
      setProfileReady(false);
      if (currentUser) {
        void ensureUserProfile(currentUser).catch((err) => {
          setAuthError(
            err instanceof Error ? err.message : 'Unable to sync profile.'
          );
        });
      } else {
        setWishes([]);
      }
    });
    return () => unsub();
  }, [ensureUserProfile]);

  useEffect(() => {
    if (!authReady || !user || !profileReady || !db) return;

    const firestore = db;
    const progressPath = `users/${user.uid}/progress/main`;
    const progressRefDoc = doc(firestore, 'users', user.uid, 'progress', 'main');
    const unsubProgress = onSnapshot(
      progressRefDoc,
      (snap) => {
        if (snap.exists()) {
          const data = snap.data();
          setProgress((prev) => ({
            openedEnvelopes: Array.from(
              new Set([
                ...prev.openedEnvelopes,
                ...(Array.isArray(data.openedEnvelopes)
                  ? data.openedEnvelopes
                  : []),
              ])
            ).slice(0, 10),
            likedTraits: Array.from(
              new Set([
                ...prev.likedTraits,
                ...(Array.isArray(data.likedTraits) ? data.likedTraits : []),
              ])
            ).slice(0, 10),
            wishMade: Boolean(data.wishMade || prev.wishMade),
            cakeCut: Boolean(data.cakeCut || prev.cakeCut),
            giftOpened: Boolean(data.giftOpened || prev.giftOpened),
          }));
        }
      },
      (error) => {
        handleFirestoreError(error, OperationType.GET, progressPath);
      }
    );

    const wishesPath = `users/${user.uid}/wishes`;
    const wishesQuery = query(
      collection(firestore, 'users', user.uid, 'wishes'),
      where('uid', '==', user.uid)
    );
    const unsubWishes = onSnapshot(
      wishesQuery,
      (snapshot) => {
        const list: SavedWish[] = snapshot.docs
          .map((d) => ({
            id: d.id,
            ...(d.data() as Omit<SavedWish, 'id'>),
          }))
          .sort((a, b) => {
            const aMs = a.createdAt?.toMillis?.() ?? 0;
            const bMs = b.createdAt?.toMillis?.() ?? 0;
            return bMs - aMs;
          });
        setWishes(list);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, wishesPath);
      }
    );

    return () => {
      unsubProgress();
      unsubWishes();
    };
  }, [authReady, user, profileReady]);

  const persistProgress = useCallback(
    async (next: ProgressState) => {
      if (!user || !profileReady || !db) return;
      const path = `users/${user.uid}/progress/main`;
      try {
        const progressRefDoc = doc(db, 'users', user.uid, 'progress', 'main');
        await setDoc(progressRefDoc, {
          uid: user.uid,
          openedEnvelopes: next.openedEnvelopes.slice(0, 10),
          likedTraits: next.likedTraits.slice(0, 10),
          wishMade: next.wishMade,
          cakeCut: next.cakeCut,
          giftOpened: next.giftOpened,
          updatedAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, path);
      }
    },
    [user, profileReady]
  );

  const signInWithGoogle = useCallback(async () => {
    if (!auth || !googleProvider) {
      setAuthError('Firebase Authentication is not configured for this environment.');
      return;
    }
    setAuthError(null);
    setSigningIn(true);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      const code =
        typeof err === 'object' && err !== null && 'code' in err
          ? String((err as { code?: string }).code)
          : '';
      if (
        code === 'auth/popup-closed-by-user' ||
        code === 'auth/cancelled-popup-request'
      ) {
        setAuthError('Sign-in popup was closed before completing.');
      } else if (code === 'auth/unauthorized-domain') {
        setAuthError(
          'Add this website domain to Firebase Console -> Authentication -> Settings -> Authorized domains to enable Google Sign-In here.'
        );
      } else {
        setAuthError(
          err instanceof Error
            ? err.message
            : 'Unable to complete Google sign-in.'
        );
      }
    } finally {
      setSigningIn(false);
    }
  }, []);

  const signOut = useCallback(async () => {
    setAuthError(null);
    setProfileReady(false);
    if (auth) {
      await firebaseSignOut(auth);
    }
  }, []);

  const markEnvelopeOpened = useCallback(
    async (id: string) => {
      const safeId = id.slice(0, 64);
      const prev = progressRef.current;
      if (prev.openedEnvelopes.includes(safeId)) return;
      const next: ProgressState = {
        ...prev,
        openedEnvelopes: [...prev.openedEnvelopes, safeId].slice(0, 10),
      };
      setProgress(next);
      await persistProgress(next);
    },
    [persistProgress]
  );

  const toggleTraitLike = useCallback(
    async (id: string) => {
      const safeId = id.slice(0, 64);
      const prev = progressRef.current;
      const exists = prev.likedTraits.includes(safeId);
      const likedTraits = exists
        ? prev.likedTraits.filter((item) => item !== safeId)
        : [...prev.likedTraits, safeId].slice(0, 10);
      const next: ProgressState = { ...prev, likedTraits };
      setProgress(next);
      await persistProgress(next);
    },
    [persistProgress]
  );

  const setWishMade = useCallback(async () => {
    const prev = progressRef.current;
    if (prev.wishMade) return;
    const next: ProgressState = { ...prev, wishMade: true };
    setProgress(next);
    await persistProgress(next);
  }, [persistProgress]);

  const setCakeCut = useCallback(async () => {
    const prev = progressRef.current;
    if (prev.cakeCut) return;
    const next: ProgressState = { ...prev, wishMade: true, cakeCut: true };
    setProgress(next);
    await persistProgress(next);
  }, [persistProgress]);

  const setGiftOpened = useCallback(async () => {
    const prev = progressRef.current;
    if (prev.giftOpened) return;
    const next: ProgressState = { ...prev, giftOpened: true };
    setProgress(next);
    await persistProgress(next);
  }, [persistProgress]);

  const saveWishNote = useCallback(
    async (wishText: string, category: WishCategory): Promise<boolean> => {
      if (!user || !db) return false;
      const trimmed = wishText.trim().slice(0, 500);
      if (!trimmed) return false;
      const wishesPath = `users/${user.uid}/wishes`;
      try {
        await addDoc(collection(db, 'users', user.uid, 'wishes'), {
          uid: user.uid,
          wishText: trimmed,
          category,
          createdAt: serverTimestamp(),
        });
        return true;
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, wishesPath);
      }
    },
    [user]
  );

  const deleteWishNote = useCallback(
    async (wishId: string) => {
      if (!user || !db) return;
      const path = `users/${user.uid}/wishes/${wishId}`;
      try {
        await deleteDoc(doc(db, 'users', user.uid, 'wishes', wishId));
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, path);
      }
    },
    [user]
  );

  return (
    <AuthProgressContext.Provider
      value={{
        user,
        authReady,
        authError,
        signingIn,
        progress,
        wishes,
        signInWithGoogle,
        signOut,
        markEnvelopeOpened,
        toggleTraitLike,
        setWishMade,
        setCakeCut,
        setGiftOpened,
        saveWishNote,
        deleteWishNote,
      }}
    >
      {children}
    </AuthProgressContext.Provider>
  );
}

export function useAuthProgress() {
  const ctx = useContext(AuthProgressContext);
  if (!ctx) {
    throw new Error('useAuthProgress must be used within AuthProgressProvider');
  }
  return ctx;
}
