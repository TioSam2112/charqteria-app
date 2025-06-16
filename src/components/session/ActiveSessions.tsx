import { Session } from '@/types/globals';
import { Button } from '@/components/helpers/components/ui/button';
import { useRouter } from 'next/navigation';
import { Car, MapPin, DollarSign } from 'lucide-react';

interface ActiveSessionsProps {
  sessions: Session[];
}

export const ActiveSessions = ({ sessions }: ActiveSessionsProps) => {
  const router = useRouter();

  if (sessions.length === 0) return null;

  return (
    <div className="mb-8">
      <h2 className="text-2xl font-bold text-white mb-4">Sesiones Activas</h2>
      <div className="grid gap-4">
        {sessions.map((session) => (
          <div
            key={session.id}
            className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-xl p-4 hover:bg-white/10 transition-all duration-300"
          >
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2">
                  <Car className="w-4 h-4 text-yellow-500" />
                  <span className="text-white font-medium">{session.vehicleName}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-yellow-500" />
                  <div className="flex items-center flex-wrap gap-1">
                    {session.route.map((location, index) => (
                      <span key={location} className="text-white text-sm">
                        {index > 0 && <span className="text-neutral-400 mx-1">→</span>}
                        {location}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <DollarSign className="w-4 h-4 text-yellow-500" />
                  <span className="text-white font-medium">
                    ${new Intl.NumberFormat('es-CL').format(session.amount)}
                  </span>
                </div>
              </div>
              <Button
                onClick={() => router.push(`/session/${session.id}`)}
                className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold px-4 py-2 rounded-xl w-full sm:w-auto"
              >
                Continuar Sesión
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}; 