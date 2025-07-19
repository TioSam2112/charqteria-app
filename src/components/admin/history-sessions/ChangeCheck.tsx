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
    novelty.noveltyType === "Cambio" ||
    novelty.noveltyType === "Descuento y reintegro de mercancía" ||
    "Sobrante de ruta"

  if (!isTargetNovelty) {
    return (
      <div className="informe-change-cell">
        <div className="informe-change-status text-neutral-500">
          <span className="text-xs">N/A</span>
        </div>
      </div>
    )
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
          const original = { ...nov, client: nov.client || "" }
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
    <div className="informe-change-cell">
      {canInteract ? (
        <>
          {/* Botones interactivos */}
          <div className="flex items-center gap-1 mb-1">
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
              <CheckCircle className="w-3 h-3" />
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
              <XCircle className="w-3 h-3" />
            </button>
          </div>

          {/* Botón quitar firma */}
          {isSigned && (
            <button
              onClick={() => handleChangeCheck(null)}
              disabled={isUpdating}
              className="px-1 py-0.5 text-xs rounded bg-neutral-700 text-neutral-300 border border-white/10 hover:bg-red-500/20 hover:text-red-400 transition-all duration-200 mb-1"
              title="Quitar firma"
            >
              Quitar
            </button>
          )}

          {/* Estado actual */}
          {novelty.hasChange === true ? (
            <div className="informe-change-status informe-change-approved">✓ Sí</div>
          ) : novelty.hasChange === false ? (
            <div className="informe-change-status text-red-400">✗ No</div>
          ) : (
            <div className="informe-change-status text-neutral-500">
              <span className="text-xs">Pendiente</span>
            </div>
          )}
        </>
      ) : (
        <>
          {/* Vista de solo lectura */}
          {novelty.hasChange !== undefined ? (
            <div className={`informe-change-status ${novelty.hasChange ? "informe-change-approved" : "text-red-400"}`}>
              {novelty.hasChange ? "✓ Sí" : "✗ No"}
            </div>
          ) : (
            <div className="informe-change-status text-neutral-500">
              <span className="text-xs">Pendiente</span>
            </div>
          )}
        </>
      )}

      {/* Información de firma */}
      {isSigned && (
        <div className="informe-change-details">
          <div className="informe-change-signature">{novelty.changeReviewedBy?.split("@")[0]}</div>
          <div className="text-xs text-neutral-400">
            {novelty.changeReviewedAt &&
              new Date(novelty.changeReviewedAt).toLocaleDateString("es-CO", {
                day: "2-digit",
                month: "2-digit",
                year: "2-digit",
                hour: "2-digit",
                minute: "2-digit",
              })}
          </div>
        </div>
      )}
    </div>
  )
}
