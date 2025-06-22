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

  // Solo mostrar para novedades específicas y usuarios con rol control_cambios o admin
  const shouldShowCheck = (
    (novelty.noveltyType === "Reintegro de mercancía" || 
     novelty.noveltyType === "Devolución y reintegro de mercancía") &&
    (userRole === "control_cambios" || userRole === "admin")
  )

  if (!shouldShowCheck) {
    return null
  }

  const handleChangeCheck = async (hasChange: boolean) => {
    if (isUpdating) return

    try {
      setIsUpdating(true)
      
      // Obtener la sesión actual
      const sessionRef = doc(db, "sessions", sessionId)
      const sessionDoc = await getDoc(sessionRef)
      
      if (!sessionDoc.exists()) {
        throw new Error("Sesión no encontrada")
      }

      const sessionData = sessionDoc.data()
      const novelties = sessionData.novelties || []

      // Encontrar y actualizar la novedad específica
      const updatedNovelties = novelties.map((nov: any) => {
        if (nov.id === novelty.id) {
          return {
            ...nov,
            hasChange: hasChange,
            changeReviewedBy: auth.currentUser?.email,
            changeReviewedAt: new Date().toISOString(),
          }
        }
        return nov
      })

      // Actualizar la sesión con las novedades actualizadas
      await updateDoc(sessionRef, {
        novelties: updatedNovelties
      })

      onUpdate()
    } catch (error) {
      console.error("Error al actualizar el check de cambio:", error)
    } finally {
      setIsUpdating(false)
    }
  }

  return (
    <div className="flex items-center gap-2">
      <span className="text-xs text-neutral-400 mr-2">Cambio:</span>
      
      <button
        onClick={() => handleChangeCheck(true)}
        disabled={isUpdating}
        className={`p-1 rounded transition-all duration-200 ${
          novelty.hasChange === true
            ? "bg-green-500/20 text-green-400 border border-green-500/50"
            : "bg-white/5 text-neutral-400 hover:bg-green-500/10 hover:text-green-400 border border-white/10"
        }`}
        title="Tiene cambio"
      >
        <CheckCircle className="w-4 h-4" />
      </button>

      <button
        onClick={() => handleChangeCheck(false)}
        disabled={isUpdating}
        className={`p-1 rounded transition-all duration-200 ${
          novelty.hasChange === false
            ? "bg-red-500/20 text-red-400 border border-red-500/50"
            : "bg-white/5 text-neutral-400 hover:bg-red-500/10 hover:text-red-400 border border-white/10"
        }`}
        title="No tiene cambio"
      >
        <XCircle className="w-4 h-4" />
      </button>

      {novelty.hasChange !== undefined && (
        <span className="text-xs text-neutral-500 ml-2">
          {novelty.hasChange ? "✓ Sí" : "✗ No"}
        </span>
      )}
    </div>
  )
} 