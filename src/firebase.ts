import { initializeApp } from 'firebase/app';
import {
  getFirestore, doc, setDoc, increment, collection, addDoc,
  onSnapshot, query, where, serverTimestamp,
} from 'firebase/firestore';

const cfg = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

// Chưa điền .env thì db = null, app vẫn chạy (tim/feedback chỉ lưu tạm trên máy).
export const firebaseReady = Boolean(cfg.apiKey && cfg.projectId);
const db = firebaseReady ? getFirestore(initializeApp(cfg)) : null;

export type Feedback = { id: string; charId: string; name: string; text: string; ts: number };

/** delta = +1 (thả tim) hoặc -1 (bỏ tim) */
export async function changeLike(charId: string, delta: 1 | -1) {
  if (!db) return;
  await setDoc(doc(db, 'likes', charId), { count: increment(delta) }, { merge: true });
}

export function watchLikes(cb: (m: Record<string, number>) => void) {
  if (!db) return () => {};
  return onSnapshot(collection(db, 'likes'), (snap) => {
    const m: Record<string, number> = {};
    snap.forEach((d) => (m[d.id] = Math.max(0, d.data().count ?? 0)));
    cb(m);
  });
}

export async function sendFeedback(charId: string, name: string, text: string) {
  if (!db) return;
  await addDoc(collection(db, 'feedback'), {
    charId, name: name.trim() || 'Ẩn danh', text: text.trim(), createdAt: serverTimestamp(),
  });
}

export function watchFeedback(charId: string, cb: (list: Feedback[]) => void) {
  if (!db) return () => {};
  const q = query(collection(db, 'feedback'), where('charId', '==', charId));
  return onSnapshot(q, (snap) => {
    const list = snap.docs.map((d) => {
      const x = d.data();
      return { id: d.id, charId, name: x.name, text: x.text, ts: x.createdAt?.toMillis?.() ?? Date.now() };
    });
    cb(list.sort((a, b) => b.ts - a.ts));
  });
}
