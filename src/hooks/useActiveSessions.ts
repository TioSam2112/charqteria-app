import { useState, useEffect } from 'react';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { db } from '@/config/firebase.config';
import { Session } from '@/types/globals';
import { auth } from '@/config/firebase.config';

const useActiveSessions = () => {
  const [activeSessions, setActiveSessions] = useState<Session[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const fetchActiveSessions = async () => {
      if (!auth.currentUser) return;
      
      try {
        setIsLoading(true);
        const sessionsRef = collection(db, 'sessions');
        const q = query(
          sessionsRef,
          where('status', '==', 'active')
        );
        
        const querySnapshot = await getDocs(q);
        const sessions = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        })) as Session[];
        
        // Filtrar sesiones donde el usuario es creador o participante
        const userActiveSessions = sessions.filter(session => {
          const isCreator = session.creatorId === auth.currentUser?.uid;
          const isParticipant = session.participants?.some(p => p.id === auth.currentUser?.uid);
          
          return isCreator || isParticipant;
        });
        
        setActiveSessions(userActiveSessions);
      } catch (err) {
        setError(err as Error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchActiveSessions();
  }, []);

  return { activeSessions, isLoading, error };
};

export default useActiveSessions; 