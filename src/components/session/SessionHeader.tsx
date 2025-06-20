"use client"

import Image from "next/image"
import { Share2, CheckCircle, Car, MapPin, DollarSign, User } from "lucide-react"
import { Button } from "@/components/helpers/components/ui/button"
import type { Session } from "@/types/globals"
import charqteriaLogo from "../../../assets/logo-charqteria-blanco.png"
import { auth } from "@/config/firebase.config"
import { doc, updateDoc } from "firebase/firestore"
import { db } from "@/config/firebase.config"
import { useRouter } from "next/navigation"

interface SessionHeaderProps {
  session: Session
  onShare: () => void
}

export const SessionHeader = ({ session, onShare }: SessionHeaderProps) => {
  const router = useRouter()

  const handleShare = async () => {
    try {
      // Asegurarnos de que la URL base sea correcta
      const baseUrl = window.location.origin
      // Generar el enlace de invitación correcto
      const shareUrl = `${baseUrl}/shared-session/${session.id}`

      // Copiar al portapapeles
      await navigator.clipboard.writeText(shareUrl)

      // Mostrar mensaje de éxito
      onShare()
    } catch (err) {
      console.error("Error al copiar:", err)
    }
  }

  const handleCompleteSession = async () => {
    try {
      // Actualizar el estado de la sesión a completed
      const sessionRef = doc(db, "sessions", session.id)
      console.log(sessionRef)
      await updateDoc(sessionRef, {
        status: "completed",
        endTime: new Date(),
      })
      console.log("Sesión finalizada")

      // Cerrar sesión y redirigir al login
      await auth.signOut()
      router.push("/")
    } catch (err) {
      console.error("Error al finalizar la sesión:", err)
    }
  }

  // Verificar si el usuario actual es el creador de la sesión
  const isCreator = auth.currentUser?.uid === session.creatorId

  return (
    <header className="backdrop-blur-xl bg-black/50 border-b border-white/10">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center justify-between py-4 gap-4">
          <div className="flex flex-col sm:flex-row items-center gap-6 w-full lg:w-auto">
            <div className="flex items-center gap-3">
              <Image
                src={charqteriaLogo || "/placeholder.svg"}
                alt="Charqteria Logo"
                className="w-12 h-12 object-contain"
              />
              <div>
                <h1 className="text-white font-bold text-lg">CHARQTERÍA</h1>
                <p className="text-yellow-500 text-sm">Sesión Activa</p>
              </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 w-full lg:w-auto">
              <div className="flex flex-col items-center min-w-[120px] bg-white/5 rounded-lg p-3">
                <div className="flex items-center gap-2 mb-1">
                  <User className="w-4 h-4 text-yellow-500" />
                  <p className="text-neutral-400 text-xs">Creador</p>
                </div>
                <p className="text-white font-medium text-sm text-center">{session.creatorName}</p>
              </div>
              <div className="flex flex-col items-center min-w-[120px] bg-white/5 rounded-lg p-3">
                <div className="flex items-center gap-2 mb-1">
                  <Car className="w-4 h-4 text-yellow-500" />
                  <p className="text-neutral-400 text-xs">Vehículo</p>
                </div>
                <p className="text-white font-medium text-sm text-center">{session.vehicleName}</p>
              </div>
              <div className="flex flex-col items-center min-w-[120px] bg-white/5 rounded-lg p-3">
                <div className="flex items-center gap-2 mb-1">
                  <DollarSign className="w-4 h-4 text-yellow-500" />
                  <p className="text-neutral-400 text-xs">Monto</p>
                </div>
                <p className="text-white font-medium text-sm">
                  ${new Intl.NumberFormat("es-CL").format(session.amount)}
                </p>
              </div>
              <div className="flex flex-col items-center min-w-[120px] bg-white/5 rounded-lg p-3">
                <div className="flex items-center gap-2 mb-1">
                  <MapPin className="w-4 h-4 text-yellow-500" />
                  <p className="text-neutral-400 text-xs">Ruta</p>
                </div>
                <div className="flex items-center flex-wrap justify-center text-xs">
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

          {isCreator && session.status === "active" && (
            <div className="flex gap-2 w-full lg:w-auto">
              <Button
                onClick={handleShare}
                className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold px-4 py-2 rounded-xl flex items-center gap-2 transition-all duration-300 flex-1 lg:flex-none"
              >
                <Share2 className="w-4 h-4" />
                Compartir
              </Button>
              <Button
                onClick={handleCompleteSession}
                className="bg-green-500 hover:bg-green-600 text-white font-bold px-4 py-2 rounded-xl flex items-center gap-2 transition-all duration-300 flex-1 lg:flex-none"
              >
                <CheckCircle className="w-4 h-4" />
                Finalizar
              </Button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
