"use client"

import { useState } from "react"
import { CheckCircle, XCircle } from "lucide-react"
import { doc, updateDoc, getDoc } from "firebase/firestore"
import { db, auth } from "@/config/firebase.config"
import type { NoveltyOnSession } from "@/types/globals"

interface ChangeCheckProps {
  novelty: NoveltyOnSession
  sessionId: string
  userRole: string
  onUpdate: () => void
}

export const ChangeCheck = ({ novelty, sessionId, userRole, onUpdate }: ChangeCheckProps) => {
  const [isUpdating, setIsUpdating] = useState(false)

  // Solo mostrar para novedades específicas
  const isTargetNovelty =
    novelty.noveltyType === "Cambio" || novelty.noveltyType === "Devolución y reintegro de mercancía" || "Sobrante de ruta"

  if (!isTargetNovelty) {
    return null
  }

  // Solo puede firmar/quitar check el usuario control_cambios que lo firmó
  const currentUserEmail = auth.currentUser?.email
  const isControlCambios = userRole === "control_cambios"
  const isSigned = novelty.hasChange !== undefined && novelty.changeReviewedBy
  const isSignedByCurrentUser = isSigned && novelty.changeReviewedBy === currentUserEmail

  // Solo puede interactuar si es control_cambios y (no está firmado o lo firmó él mismo)
  const canInteract = isControlCambios && (!isSigned || isSignedByCurrentUser)

  const handleChangeCheck = async (hasChange: boolean | null) => {
    if (isUpdating) return

    try {
      setIsUpdating(true)
      const sessionRef = doc(db, "sessions", sessionId)
      const sessionDoc = await getDoc(sessionRef)
      if (!sessionDoc.exists()) {
        throw new Error("Sesión no encontrada")
      }
      const sessionData = sessionDoc.data()
      const novelties = sessionData.novelties || []
      const updatedNovelties = novelties.map((nov: any) => {
        if (nov.id === novelty.id) {
          // Copia profunda para no perder campos
          const original = { ...nov, client: nov.client || "" };
          if (hasChange === null) {
            // Quitar firma: pon los campos de cambio en null para que Firebase lo acepte
            return {
              ...original,
              hasChange: null,
              changeReviewedBy: null,
              changeReviewedAt: null,
            }
          }
          // Firmar
          return {
            ...original,
            hasChange: hasChange,
            changeReviewedBy: currentUserEmail,
            changeReviewedAt: new Date().toISOString(),
          }
        }
        return nov
      })
      await updateDoc(sessionRef, {
        novelties: updatedNovelties,
      })
      onUpdate()
    } catch (error) {
      console.error("Error al actualizar el check de cambio:", error)
    } finally {
      setIsUpdating(false)
    }
  }

  return (
    <div className="flex flex-col gap-1 min-w-[140px] sm:min-w-[160px]">
      <div className="flex items-center gap-1 sm:gap-2">
        <span className="text-[10px] sm:text-xs text-neutral-400 mr-1 sm:mr-2">Cambio:</span>
        {canInteract ? (
          <>
            <button
              onClick={() => handleChangeCheck(true)}
              disabled={isUpdating || (novelty.hasChange === true && !!isSigned)}
              className={`p-1 rounded transition-all duration-200 ${
                novelty.hasChange === true
                  ? "bg-green-500/20 text-green-400 border border-green-500/50"
                  : "bg-white/5 text-neutral-400 hover:bg-green-500/10 hover:text-green-400 border border-white/10"
              }`}
              title="Tiene cambio"
            >
              <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4" />
            </button>
            <button
              onClick={() => handleChangeCheck(false)}
              disabled={isUpdating || (novelty.hasChange === false && !!isSigned)}
              className={`p-1 rounded transition-all duration-200 ${
                novelty.hasChange === false
                  ? "bg-red-500/20 text-red-400 border border-red-500/50"
                  : "bg-white/5 text-neutral-400 hover:bg-red-500/10 hover:text-red-400 border border-white/10"
              }`}
              title="No tiene cambio"
            >
              <XCircle className="w-3 h-3 sm:w-4 sm:h-4" />
            </button>
            {isSigned && (
              <button
                onClick={() => handleChangeCheck(null)}
                disabled={isUpdating}
                className="ml-1 sm:ml-2 px-1 sm:px-2 py-1 text-[10px] sm:text-xs rounded bg-neutral-700 text-neutral-300 border border-white/10 hover:bg-red-500/20 hover:text-red-400 transition-all duration-200"
                title="Quitar firma"
              >
                <span className="hidden sm:inline">Quitar firma</span>
                <span className="sm:hidden">Quitar</span>
              </button>
            )}
          </>
        ) : (
          <>
            {novelty.hasChange !== undefined && (
              <span
                className={`text-[10px] sm:text-xs font-semibold ml-1 sm:ml-2 ${novelty.hasChange ? "text-green-400" : "text-red-400"}`}
              >
                {novelty.hasChange ? "✓ Sí" : "✗ No"}
              </span>
            )}
          </>
        )}
      </div>
      {/* Mostrar info de firma si existe */}
      {isSigned && (
        <span className="text-[9px] sm:text-[11px] text-neutral-400 ml-4 sm:ml-6 mt-1">
          Firmado por: <span className="text-yellow-400">{novelty.changeReviewedBy}</span> el{" "}
          {novelty.changeReviewedAt ? new Date(novelty.changeReviewedAt).toLocaleString("es-CO") : ""}
        </span>
      )}
    </div>
  )
}
