"use client"

import type { Session } from "@/types/globals"
import { Button } from "@/components/helpers/components/ui/button"
import { useRouter } from "next/navigation"
import { Car, MapPin, DollarSign, Clock } from "lucide-react"

interface ActiveSessionsProps {
  sessions: Session[]
}

export const ActiveSessions = ({ sessions }: ActiveSessionsProps) => {
  const router = useRouter()

  if (sessions.length === 0) return null

  return (
    <div className="mb-8">
      <div className="flex items-center gap-3 mb-6">
        <Clock className="w-6 h-6 text-yellow-500" />
        <h2 className="text-2xl font-bold text-white">Sesiones Activas</h2>
      </div>
      <div className="grid gap-4">
        {sessions.map((session) => (
          <div
            key={session.id}
            className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all duration-300 shadow-lg"
          >
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex flex-col gap-3 flex-1">
                <div className="flex items-center gap-2">
                  <Car className="w-4 h-4 text-yellow-500" />
                  <span className="text-white font-medium">{session.vehicleName}</span>
                  <span className="px-2 py-1 bg-green-500/20 text-green-400 text-xs font-medium rounded-full border border-green-500/30">
                    Activa
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-yellow-500" />
                  <div className="flex items-center flex-wrap gap-1">
                    {session.route.map((location, index) => (
                      <span key={location} className="text-neutral-300 text-sm">
                        {index > 0 && <span className="text-neutral-500 mx-1">→</span>}
                        {location}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <DollarSign className="w-4 h-4 text-yellow-500" />
                  <span className="text-white font-medium">
                    ${new Intl.NumberFormat("es-CL").format(session.amount)}
                  </span>
                </div>
              </div>
              <Button
                onClick={() => router.push(`/session/${session.id}`)}
                className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold px-6 py-3 rounded-xl w-full sm:w-auto transition-all duration-300 shadow-lg hover:shadow-yellow-500/25"
              >
                Continuar Sesión
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
