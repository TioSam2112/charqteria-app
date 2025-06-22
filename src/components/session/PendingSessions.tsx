"use client"

import type { Session } from "@/types/globals"
import { Button } from "@/components/helpers/components/ui/button"
import { useRouter } from "next/navigation"
import { Car, MapPin, DollarSign, Clock, UserPlus } from "lucide-react"
import { auth } from "@/config/firebase.config"
import { doc, updateDoc, arrayUnion, arrayRemove } from "firebase/firestore"
import { db } from "@/config/firebase.config"
import { getUserById } from "@/lib/repositories/auth-register"

interface PendingSessionsProps {
  sessions: Session[]
}

export const PendingSessions = ({ sessions }: PendingSessionsProps) => {
  const router = useRouter()

  const handleJoinSession = async (session: Session) => {
    const currentUser = auth.currentUser
    if (!currentUser) return

    try {
      // Obtener información del usuario
      const userData = await getUserById(currentUser.uid)
      const userName = (userData as any).name

      // Actualizar la sesión: agregar como participante y remover de invitaciones pendientes
      const sessionRef = doc(db, "sessions", session.id)
      await updateDoc(sessionRef, {
        participants: arrayUnion({
          id: currentUser.uid,
          name: userName,
          joinedAt: new Date(),
        }),
        pendingInvitations: arrayRemove({
          userId: currentUser.uid,
          userName: userName,
          userEmail: currentUser.email,
          invitedAt: new Date(),
        }),
      })

      // Redirigir a la página de la sesión
      router.push(`/session/${session.id}`)
    } catch (err) {
      console.error("Error al unirse a la sesión:", err)
    }
  }

  if (sessions.length === 0) {
    return null
  }

  return (
    <div className="mb-8">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-white mb-2">Sesiones Pendientes</h2>
        <p className="text-neutral-400">Te han invitado a estas sesiones de trabajo</p>
      </div>

      <div className="grid gap-4">
        {sessions.map((session) => (
          <div
            key={session.id}
            className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all duration-300"
          >
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-3">
                  <Clock className="w-5 h-5 text-yellow-500" />
                  <span className="text-yellow-500 text-sm font-medium">Invitación Pendiente</span>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="flex flex-col">
                    <div className="flex items-center gap-2 mb-1">
                      <UserPlus className="w-4 h-4 text-yellow-500" />
                      <p className="text-neutral-400 text-xs">Creador</p>
                    </div>
                    <p className="text-white font-medium text-sm">{session.creatorName}</p>
                  </div>
                  <div className="flex flex-col">
                    <div className="flex items-center gap-2 mb-1">
                      <Car className="w-4 h-4 text-yellow-500" />
                      <p className="text-neutral-400 text-xs">Vehículo</p>
                    </div>
                    <p className="text-white font-medium text-sm">{session.vehicleName}</p>
                  </div>
                  <div className="flex flex-col">
                    <div className="flex items-center gap-2 mb-1">
                      <DollarSign className="w-4 h-4 text-yellow-500" />
                      <p className="text-neutral-400 text-xs">Monto</p>
                    </div>
                    <p className="text-white font-medium text-sm">
                      ${new Intl.NumberFormat("es-CL").format(session.amount)}
                    </p>
                  </div>
                  <div className="flex flex-col">
                    <div className="flex items-center gap-2 mb-1">
                      <MapPin className="w-4 h-4 text-yellow-500" />
                      <p className="text-neutral-400 text-xs">Ruta</p>
                    </div>
                    <div className="flex items-center flex-wrap text-xs">
                      {session.route.slice(0, 2).map((location, index) => (
                        <span key={location} className="text-white font-medium">
                          {index > 0 && <span className="text-neutral-400 mx-1">→</span>}
                          {location}
                        </span>
                      ))}
                      {session.route.length > 2 && (
                        <span className="text-neutral-400 ml-1">+{session.route.length - 2} más</span>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <Button
                onClick={() => handleJoinSession(session)}
                className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold px-6 py-3 rounded-xl flex items-center gap-2 transition-all duration-300 whitespace-nowrap"
              >
                <UserPlus className="w-4 h-4" />
                Unirse
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
} 