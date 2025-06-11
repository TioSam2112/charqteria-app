import { useState, useEffect } from 'react'
import { doc, getDoc, onSnapshot, updateDoc, arrayUnion, arrayRemove } from 'firebase/firestore'
import { db } from '@/config/firebase.config'
import { Session } from '@/types/globals'
import { v4 as uuidv4 } from 'uuid'
import { NoveltyOnSession } from '@/types/globals'

export const useSession = (sessionId: string) => {
  const [session, setSession] = useState<Session | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    if (!sessionId) return;
    setIsLoading(true);
    const sessionRef = doc(db, 'sessions', sessionId);
    const unsubscribe = onSnapshot(sessionRef, (sessionDoc) => {
      if (sessionDoc.exists()) {
        setSession({ id: sessionDoc.id, ...sessionDoc.data() } as Session)
      } else {
        setSession(null)
      }
      setIsLoading(false)
    }, (err) => {
      setError(err as Error)
      setIsLoading(false)
    })
    return () => unsubscribe();
  }, [sessionId])

  // Agregar novedad
  const addNovelty = async (novelty: Omit<NoveltyOnSession, 'id'>) => {
    if (!sessionId) return;
    const sessionRef = doc(db, 'sessions', sessionId);
    const newNovelty = { ...novelty, id: uuidv4() };
    const currentNovelties = session?.novelties || [];
    await updateDoc(sessionRef, {
      novelties: [...currentNovelties, newNovelty]
    });
  };

  // Editar novedad
  const editNovelty = async (noveltyId: string, data: Partial<NoveltyOnSession>) => {
    if (!sessionId) return;
    const sessionRef = doc(db, 'sessions', sessionId);
    const currentNovelties = session?.novelties || [];
    const updatedNovelties = currentNovelties.map(nov => nov.id === noveltyId ? { ...nov, ...data, updatedAt: new Date().toISOString() } : nov);
    await updateDoc(sessionRef, {
      novelties: updatedNovelties
    });
  };

  // Eliminar novedad
  const deleteNovelty = async (noveltyId: string) => {
    if (!sessionId) return;
    const sessionRef = doc(db, 'sessions', sessionId);
    const currentNovelties = session?.novelties || [];
    const updatedNovelties = currentNovelties.filter(nov => nov.id !== noveltyId);
    await updateDoc(sessionRef, {
      novelties: updatedNovelties
    });
  };

  return { session, isLoading, error, addNovelty, editNovelty, deleteNovelty }
} 