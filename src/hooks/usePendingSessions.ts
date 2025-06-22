import { useState, useEffect } from 'react';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { db } from '@/config/firebase.config';
import { Session } from '@/types/globals';
import { auth } from '@/config/firebase.config';

const usePendingSessions = () => {
  const [pendingSessions, setPendingSessions] = useState<Session[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchPendingSessions = async () => {
      if (!auth.currentUser) return;
      
      try {
        setIsLoading(true);
        const sessionsRef = collection(db, 'sessions');
        const q = query(sessionsRef, where('status', '==', 'active'));
        
        const querySnapshot = await getDocs(q);
        const sessions = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        })) as Session[];
        
        // Filtrar sesiones donde el usuario está invitado pero no es participante
        const userPendingSessions = sessions.filter(session => {
          const isCreator = session.creatorId === auth.currentUser?.uid;
          const isParticipant = session.participants?.some(p => p.id === auth.currentUser?.uid);
          const isInvited = session.pendingInvitations?.some(inv => inv.userId === auth.currentUser?.uid);
          
          return !isCreator && !isParticipant && isInvited;
        });
        
        setPendingSessions(userPendingSessions);
      } catch (err) {
        console.error('Error fetching pending sessions:', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchPendingSessions();
  }, []);

  return { pendingSessions, isLoading };
};

export default usePendingSessions; 