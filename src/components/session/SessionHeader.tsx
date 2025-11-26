"use client"

import Image from "next/image"
import { Users, CheckCircle, Car, MapPin, DollarSign, User } from "lucide-react"
import { Button } from "@/components/helpers/components/ui/button"
import type { Session } from "@/types/globals"
import charqteriaLogo from "../../../assets/logo-charqteria-blanco.png"
import { auth } from "@/config/firebase.config"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { InviteUsersDialog } from "./InviteUsersDialog"

interface SessionHeaderProps {
  session: Session
  onInvite: () => void
  onCompleteSession: () => Promise<void>
}

export const SessionHeader = ({ session, onInvite, onCompleteSession }: SessionHeaderProps) => {
  const router = useRouter()
  const [showInviteDialog, setShowInviteDialog] = useState(false)
  const [isCompleting, setIsCompleting] = useState(false)

  const handleInviteUsers = () => {
    setShowInviteDialog(true)
  }

  const handleCompleteSession = async () => {
    try {
      setIsCompleting(true)
      await onCompleteSession()
      // La función completeSession ya maneja el cierre de sesión automáticamente
    } catch (err) {
      console.error("Error al finalizar la sesión:", err)
      setIsCompleting(false)
    }
  }

  // Verificar si el usuario actual es el creador de la sesión
  const isCreator = auth.currentUser?.uid === session.creatorId

  return (
    <>
      <header className="bg-neutral-900 border-b border-neutral-800">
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
                <div className="flex flex-col items-center min-w-[120px] bg-neutral-800 rounded-lg p-3 border border-neutral-700">
                  <div className="flex items-center gap-2 mb-1">
                    <User className="w-4 h-4 text-yellow-500" />
                    <p className="text-neutral-400 text-xs">Creador</p>
                  </div>
                  <p className="text-white font-medium text-sm text-center">{session.creatorName}</p>
                </div>
                <div className="flex flex-col items-center min-w-[120px] bg-neutral-800 rounded-lg p-3 border border-neutral-700">
                  <div className="flex items-center gap-2 mb-1">
                    <Car className="w-4 h-4 text-yellow-500" />
                    <p className="text-neutral-400 text-xs">Vehículo</p>
                  </div>
                  <p className="text-white font-medium text-sm text-center">{session.vehicleName}</p>
                </div>
                <div className="flex flex-col items-center min-w-[120px] bg-neutral-800 rounded-lg p-3 border border-neutral-700">
                  <div className="flex items-center gap-2 mb-1">
                    <DollarSign className="w-4 h-4 text-yellow-500" />
                    <p className="text-neutral-400 text-xs">Monto</p>
                  </div>
                  <p className="text-white font-medium text-sm">
                    ${new Intl.NumberFormat("es-CL").format(session.amount)}
                  </p>
                </div>
                <div className="flex flex-col items-center min-w-[120px] bg-neutral-800 rounded-lg p-3 border border-neutral-700">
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
                  onClick={handleInviteUsers}
                  className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold px-4 py-2 rounded-xl flex items-center gap-2 transition-colors duration-200 flex-1 lg:flex-none cursor-pointer"
                >
                  <Users className="w-4 h-4" />
                  Invitar Usuarios
                </Button>
                <Button
                  onClick={handleCompleteSession}
                  disabled={isCompleting}
                  className="bg-green-600 hover:bg-green-700 text-white font-bold px-4 py-2 rounded-xl flex items-center gap-2 transition-colors duration-200 flex-1 lg:flex-none disabled:opacity-50 cursor-pointer"
                >
                  {isCompleting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Finalizando...
                    </>
                  ) : (
                    <>
                      <CheckCircle className="w-4 h-4" />
                      Finalizar
                    </>
                  )}
                </Button>
              </div>
            )}
          </div>
        </div>
      </header>

      <InviteUsersDialog
        isOpen={showInviteDialog}
        onClose={() => setShowInviteDialog(false)}
        sessionId={session.id}
        onInvite={onInvite}
      />
    </>
  )
}
