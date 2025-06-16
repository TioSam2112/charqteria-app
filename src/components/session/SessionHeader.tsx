import Image from 'next/image'
import { Share2, CheckCircle } from 'lucide-react'
import { Button } from '@/components/helpers/components/ui/button'
import { Session } from '@/types/globals'
import charqteriaLogo from '../../../assets/logo-charqteria-blanco.png'
import { auth } from '@/config/firebase.config'
import { doc, updateDoc } from 'firebase/firestore'
import { db } from '@/config/firebase.config'
import { useRouter } from 'next/navigation'

interface SessionHeaderProps {
  session: Session
  onShare: () => void
}

export const SessionHeader = ({ session, onShare }: SessionHeaderProps) => {
  const router = useRouter();

  const handleShare = async () => {
    try {
      // Asegurarnos de que la URL base sea correcta
      const baseUrl = window.location.origin;
      // Generar el enlace de invitación correcto
      const shareUrl = `${baseUrl}/shared-session/${session.id}`;
      
      // Copiar al portapapeles
      await navigator.clipboard.writeText(shareUrl);
      
      // Mostrar mensaje de éxito
      onShare();
    } catch (err) {
      console.error('Error al copiar:', err);
    }
  };

  const handleCompleteSession = async () => {
    try {
      // Actualizar el estado de la sesión a completed
      const sessionRef = doc(db, 'sessions', session.id);
      await updateDoc(sessionRef, {
        status: 'completed',
        endTime: new Date()
      });

      // Cerrar sesión y redirigir al login
      await auth.signOut();
      router.push('/');
    } catch (err) {
      console.error('Error al finalizar la sesión:', err);
    }
  };

  // Verificar si el usuario actual es el creador de la sesión
  const isCreator = auth.currentUser?.uid === session.creatorId;

  return (
    <header className="top-0 left-0 right-0 z-50 backdrop-blur-xl bg-black/50 border-b border-white/10">
      <div className="container mx-auto px-2 sm:px-4">
        <div className="flex flex-col sm:flex-row items-center justify-between h-auto sm:h-20 gap-4 sm:gap-0 py-3 sm:py-0 overflow-x-auto">
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-8 w-full sm:w-auto">
            <Image
              src={charqteriaLogo}
              alt="Charqteria Logo"
              className="w-12 h-12 object-contain mb-2 sm:mb-0"
            />
            <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 w-full sm:w-auto">
              <div className="flex flex-col items-center min-w-[90px]">
                <p className="text-neutral-400 text-xs sm:text-sm">Creador</p>
                <p className="text-white font-medium text-xs sm:text-base">{session.creatorName}</p>
              </div>
              <div className="flex flex-col items-center min-w-[90px]">
                <p className="text-neutral-400 text-xs sm:text-sm">Vehículo</p>
                <p className="text-white font-medium text-xs sm:text-base">{session.vehicleName}</p>
              </div>
              <div className="flex flex-col items-center min-w-[90px]">
                <p className="text-neutral-400 text-xs sm:text-sm">Monto Total</p>
                <p className="text-white font-medium text-xs sm:text-base">
                  ${new Intl.NumberFormat('es-CL').format(session.amount)}
                </p>
              </div>
              <div className="flex flex-col items-center min-w-[90px]">
                <p className="text-neutral-400 text-xs sm:text-sm">Ruta</p>
                <div className="flex items-center flex-wrap justify-center">
                  {session.route.map((location, index) => (
                    <span key={location} className="text-white font-medium text-xs sm:text-base">
                      {index > 0 && <span className="text-neutral-400 mx-1">→</span>}
                      {location}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            <Button
              onClick={handleShare}
              className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold px-4 py-2 rounded-xl flex items-center gap-2 cursor-pointer w-full sm:w-auto justify-center"
            >
              <Share2 className="w-4 h-4" />
              Compartir Sesión
            </Button>
            {isCreator && session.status === 'active' && (
              <Button
                onClick={handleCompleteSession}
                className="bg-green-500 hover:bg-green-600 text-white font-bold px-4 py-2 rounded-xl flex items-center gap-2 cursor-pointer w-full sm:w-auto justify-center"
              >
                <CheckCircle className="w-4 h-4" />
                Finalizar Sesión
              </Button>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}