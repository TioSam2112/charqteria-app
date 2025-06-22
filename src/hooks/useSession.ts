import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { doc, getDoc, onSnapshot, updateDoc, arrayUnion, arrayRemove, deleteDoc } from 'firebase/firestore'
import { db } from '@/config/firebase.config'
import { Session } from '@/types/globals'
import { v4 as uuidv4 } from 'uuid'
import { NoveltyOnSession } from '@/types/globals'
import { auth } from '@/config/firebase.config'

export const useSession = (sessionId: string) => {
  const router = useRouter()
  const [session, setSession] = useState<Session | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    if (!sessionId) return;
    setIsLoading(true);
    const sessionRef = doc(db, 'sessions', sessionId);
    const unsubscribe = onSnapshot(sessionRef, (sessionDoc) => {
      if (sessionDoc.exists()) {
        const sessionData = { id: sessionDoc.id, ...sessionDoc.data() } as Session
        setSession(sessionData)
        
        // Si la sesión se completó y el usuario actual es participante o creador, cerrar sesión
        if (sessionData.status === 'completed' && auth.currentUser) {
          const isCreator = sessionData.creatorId === auth.currentUser?.uid
          const isParticipant = sessionData.participants?.some(p => p.id === auth.currentUser?.uid)
          
          if (isCreator || isParticipant) {
           auth.signOut().then(() => {
            router.push('/')
           })
          }
        }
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

  // Finalizar sesión
  const completeSession = async () => {
    if (!sessionId) return;
    const sessionRef = doc(db, 'sessions', sessionId);
    await updateDoc(sessionRef, {
      status: 'completed',
      endTime: new Date(),
    });
  };

  // Eliminar sesión
  const deleteSession = async () => {
    if (!sessionId) return;
    const sessionRef = doc(db, 'sessions', sessionId);
    await deleteDoc(sessionRef);
  };

  return { session, isLoading, error, addNovelty, editNovelty, deleteNovelty, completeSession, deleteSession }
} 