"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/helpers/components/ui/button"
import { useSession } from "@/hooks/useSession"
import { auth } from "@/config/firebase.config"
import { getUserById } from "@/lib/repositories/auth-register"
import { doc, updateDoc, arrayUnion } from "firebase/firestore"
import { db } from "@/config/firebase.config"
import Image from "next/image"
import charqteriaLogo from "../../../assets/logo-charqteria-negro.png"
import { User, Car, DollarSign, MapPin, UserPlus } from "lucide-react"

interface SharedSessionPreviewProps {
  sessionId: string
}

export const SharedSessionPreview = ({ sessionId }: SharedSessionPreviewProps) => {
  const router = useRouter()
  const { session, isLoading } = useSession(sessionId)
  const [isJoining, setIsJoining] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    // Verificar si hay un sessionId pendiente en el localStorage
    const pendingSessionId = localStorage.getItem("pendingSessionId")
    if (pendingSessionId && pendingSessionId !== sessionId) {
      // Si hay un sessionId diferente, redirigir a la sesión correcta
      router.push(`/shared-session/${pendingSessionId}`)
    }
  }, [sessionId, router])

  const handleJoinSession = async () => {
    const currentUser = auth.currentUser
    if (!currentUser || !session) return

    try {
      setIsJoining(true)
      setError(null)

      // Verificar que el usuario no sea el creador
      if (currentUser.uid === session.creatorId) {
        setError("No puedes unirte a tu propia sesión.")
        return
      }

      // Verificar que la sesión esté activa
      if (session.status !== "active") {
        setError("Esta sesión ya no está activa.")
        return
      }

      // Verificar que el usuario no haya sido ya agregado como participante
      const isAlreadyParticipant = session.participants?.some((participant: any) => participant.id === currentUser.uid)

      if (isAlreadyParticipant) {
        setError("Ya eres participante de esta sesión.")
        return
      }

      // Obtener información del usuario
      const userData = await getUserById(currentUser.uid)
      const userName = (userData as any).name

      // Actualizar la sesión con el nuevo participante
      const sessionRef = doc(db, "sessions", sessionId)
      await updateDoc(sessionRef, {
        participants: arrayUnion({
          id: currentUser.uid,
          name: userName,
          joinedAt: new Date(),
        }),
      })

      // Limpiar el sessionId pendiente
      localStorage.removeItem("pendingSessionId")

      // Redirigir a la página de la sesión
      router.push(`/session/${sessionId}`)
    } catch (err) {
      setError("Error al unirse a la sesión. Por favor, intente nuevamente.")
      console.error(err)
    } finally {
      setIsJoining(false)
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen w-full bg-gradient-to-br from-neutral-950 via-neutral-900 to-black flex items-center justify-center">
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 border-2 border-yellow-500 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-white">Cargando sesión...</p>
          </div>
        </div>
      </div>
    )
  }

  if (!session) {
    return (
      <div className="min-h-screen w-full bg-gradient-to-br from-neutral-950 via-neutral-900 to-black flex items-center justify-center">
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 text-center">
          <h1 className="text-2xl font-bold text-white mb-2">Sesión no encontrada</h1>
          <p className="text-neutral-400">La sesión que buscas no existe o ha sido eliminada.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-neutral-950 via-neutral-900 to-black relative overflow-hidden">
      {/* Elementos decorativos de fondo */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-72 h-72 bg-yellow-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-yellow-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 flex items-center justify-center min-h-screen p-4">
        <div className="w-full max-w-md">
          {/* Logo */}
          <div className="flex justify-center mb-8">
            <div className="relative">
              <Image
                src={charqteriaLogo || "/placeholder.svg"}
                alt="Charqteria Logo"
                className="w-24 h-24 object-contain drop-shadow-xl"
              />
              <div className="absolute inset-0 bg-yellow-500/10 rounded-full blur-xl"></div>
            </div>
          </div>

          {/* Título */}
          <div className="text-center mb-10">
            <h1 className="text-4xl font-bold text-white mb-4">Unirse a la Sesión</h1>
            <p className="text-neutral-300 text-lg leading-relaxed">
              Te han invitado a participar en una
              <span className="text-yellow-500"> sesión de trabajo</span>
            </p>
          </div>

          {/* Información de la sesión */}
          <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-8 shadow-2xl mb-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <User className="w-5 h-5 text-yellow-500" />
                <div>
                  <p className="text-neutral-400 text-sm">Creador</p>
                  <p className="text-white font-medium">{session.creatorName}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Car className="w-5 h-5 text-yellow-500" />
                <div>
                  <p className="text-neutral-400 text-sm">Vehículo</p>
                  <p className="text-white font-medium">{session.vehicleName}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <DollarSign className="w-5 h-5 text-yellow-500" />
                <div>
                  <p className="text-neutral-400 text-sm">Monto Total</p>
                  <p className="text-white font-medium">${new Intl.NumberFormat("es-CL").format(session.amount)}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-yellow-500 mt-1" />
                <div>
                  <p className="text-neutral-400 text-sm">Ruta</p>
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
            </div>
          </div>

          {/* Error */}
          {error && (
            <div className="bg-red-950/30 border border-red-500/30 rounded-xl p-4 mb-6">
              <p className="text-red-400 text-center">{error}</p>
            </div>
          )}

          {/* Botón de unirse */}
          <Button
            onClick={handleJoinSession}
            disabled={isJoining}
            className="w-full h-12 bg-yellow-500 hover:bg-yellow-600 text-black font-bold rounded-xl transition-all duration-300 shadow-lg hover:shadow-yellow-500/25 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isJoining ? (
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                <span>Uniéndose...</span>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <UserPlus className="w-5 h-5" />
                <span>Unirse a la Sesión</span>
              </div>
            )}
          </Button>
        </div>
      </div>
    </div>
  )
}
