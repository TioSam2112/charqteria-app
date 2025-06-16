import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Session } from '@/types/globals';
import { Button } from '@/components/helpers/components/ui/button';
import { useSession } from '@/hooks/useSession';
import { auth } from '@/config/firebase.config';
import { getUserById } from '@/lib/repositories/auth-register';
import { doc, updateDoc, arrayUnion } from 'firebase/firestore';
import { db } from '@/config/firebase.config';

interface SharedSessionPreviewProps {
  sessionId: string;
}

export const SharedSessionPreview = ({ sessionId }: SharedSessionPreviewProps) => {
  const router = useRouter();
  const { session, isLoading } = useSession(sessionId);
  const [isJoining, setIsJoining] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Verificar si hay un sessionId pendiente en el localStorage
    const pendingSessionId = localStorage.getItem('pendingSessionId');
    if (pendingSessionId && pendingSessionId !== sessionId) {
      // Si hay un sessionId diferente, redirigir a la sesión correcta
      router.push(`/shared-session/${pendingSessionId}`);
    }
  }, [sessionId, router]);

  const handleJoinSession = async () => {
    const currentUser = auth.currentUser;
    if (!currentUser || !session) return;

    try {
      setIsJoining(true);
      setError(null);

      // Verificar que el usuario no sea el creador
      if (currentUser.uid === session.creatorId) {
        setError('No puedes unirte a tu propia sesión.');
        return;
      }

      // Verificar que la sesión esté activa
      if (session.status !== 'active') {
        setError('Esta sesión ya no está activa.');
        return;
      }

      // Verificar que el usuario no haya sido ya agregado como participante
      const isAlreadyParticipant = session.participants?.some(
        (participant: any) => participant.id === currentUser.uid
      );

      if (isAlreadyParticipant) {
        setError('Ya eres participante de esta sesión.');
        return;
      }

      // Obtener información del usuario
      const userData = await getUserById(currentUser.uid);
      const userName = (userData as any).name;

      // Actualizar la sesión con el nuevo participante
      const sessionRef = doc(db, 'sessions', sessionId);
      await updateDoc(sessionRef, {
        participants: arrayUnion({
          id: currentUser.uid,
          name: userName,
          joinedAt: new Date()
        })
      });

      // Limpiar el sessionId pendiente
      localStorage.removeItem('pendingSessionId');

      // Redirigir a la página de la sesión
      router.push(`/session/${sessionId}`);
    } catch (err) {
      setError('Error al unirse a la sesión. Por favor, intente nuevamente.');
      console.error(err);
    } finally {
      setIsJoining(false);
    }
  };

  if (isLoading) {
    return <div className="text-white">Cargando...</div>;
  }

  if (!session) {
    return <div className="text-white">Sesión no encontrada</div>;
  }

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-neutral-950 via-neutral-900 to-black relative">
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-72 h-72 bg-yellow-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl"></div>
      </div>

      <main className="container mx-auto px-4 pt-24">
        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-8 shadow-2xl">
          <h1 className="text-2xl font-bold text-white mb-6">Unirse a la Sesión</h1>
          
          <div className="space-y-4">
            <div>
              <p className="text-neutral-400">Creador</p>
              <p className="text-white font-medium">{session.creatorName}</p>
            </div>
            
            <div>
              <p className="text-neutral-400">Vehículo</p>
              <p className="text-white font-medium">{session.vehicleName}</p>
            </div>
            
            <div>
              <p className="text-neutral-400">Monto Total</p>
              <p className="text-white font-medium">
                ${new Intl.NumberFormat('es-CL').format(session.amount)}
              </p>
            </div>
            
            <div>
              <p className="text-neutral-400">Ruta</p>
              <div className="flex items-center flex-wrap gap-2">
                {session.route.map((location, index) => (
                  <span key={location} className="text-white font-medium">
                    {index > 0 && <span className="text-neutral-400 mx-1">→</span>}
                    {location}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {error && (
            <p className="text-red-500 mt-4">{error}</p>
          )}

          <div className="mt-8">
            <Button
              onClick={handleJoinSession}
              disabled={isJoining}
              className="w-full bg-yellow-500 hover:bg-yellow-600 text-black font-bold px-4 py-2 rounded-xl"
            >
              {isJoining ? 'Uniéndose...' : 'Unirse a la Sesión'}
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}; 