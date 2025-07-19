"use client"

import { useState } from "react"
import { CheckCircle, XCircle } from "lucide-react"
import { doc, updateDoc, getDoc } from "firebase/firestore"
import { db, auth } from "@/config/firebase.config"
import type { NoveltyOnSession } from "@/types/globals"

interface TransferCheckProps {
  novelty: NoveltyOnSession
  sessionId: string
  userRole: string
  onUpdate: () => void
}

export const TransferCheck = ({ novelty, sessionId, userRole, onUpdate }: TransferCheckProps) => {
  const [isUpdating, setIsUpdating] = useState(false)

  // Permitir a cualquier admin
  const isAdmin = userRole === "admin"
  const currentUserEmail = auth.currentUser?.email
  const isSigned = novelty.hasTransfer !== undefined && novelty.transferReviewedBy
  const isSignedByCurrentUser = isSigned && novelty.transferReviewedBy === currentUserEmail
  const canInteract = isAdmin && (!isSigned || isSignedByCurrentUser)

  const handleTransferCheck = async (hasTransfer: boolean | null) => {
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
          // Copia profunda para no perder campos importantes
          const original = { ...nov, client: nov.client || "", createdBy: nov.createdBy || { name: "", email: "" } }
          if (hasTransfer === null) {
            return {
              ...original,
              hasTransfer: null,
              transferReviewedBy: null,
              transferReviewedAt: null,
            }
          }
          return {
            ...original,
            hasTransfer: hasTransfer,
            transferReviewedBy: currentUserEmail,
            transferReviewedAt: new Date().toISOString(),
          }
        }
        return nov
      })
      await updateDoc(sessionRef, {
        novelties: updatedNovelties,
      })
      onUpdate()
    } catch (error) {
      console.error("Error al actualizar el check de transferencia:", error)
    } finally {
      setIsUpdating(false)
    }
  }

  return (
    <div className="informe-change-cell">
      {canInteract ? (
        <>
          <div className="flex items-center gap-1 mb-1">
            <button
              onClick={() => handleTransferCheck(true)}
              disabled={isUpdating || (novelty.hasTransfer === true && !!isSigned)}
              className={`p-1 rounded transition-all duration-200 ${
                novelty.hasTransfer === true
                  ? "bg-green-500/20 text-green-400 border border-green-500/50"
                  : "bg-white/5 text-neutral-400 hover:bg-green-500/10 hover:text-green-400 border border-white/10"
              }`}
              title="Transferencia confirmada"
            >
              <CheckCircle className="w-3 h-3" />
            </button>
            <button
              onClick={() => handleTransferCheck(false)}
              disabled={isUpdating || (novelty.hasTransfer === false && !!isSigned)}
              className={`p-1 rounded transition-all duration-200 ${
                novelty.hasTransfer === false
                  ? "bg-red-500/20 text-red-400 border border-red-500/50"
                  : "bg-white/5 text-neutral-400 hover:bg-red-500/10 hover:text-red-400 border border-white/10"
              }`}
              title="No hubo transferencia"
            >
              <XCircle className="w-3 h-3" />
            </button>
          </div>
          {isSigned && (
            <button
              onClick={() => handleTransferCheck(null)}
              disabled={isUpdating}
              className="px-1 py-0.5 text-xs rounded bg-neutral-700 text-neutral-300 border border-white/10 hover:bg-red-500/20 hover:text-red-400 transition-all duration-200 mb-1"
              title="Quitar firma"
            >
              Quitar
            </button>
          )}
          {/* Estado actual */}
          {novelty.hasTransfer === true ? (
            <div className="informe-change-status informe-change-approved">✓ Sí</div>
          ) : novelty.hasTransfer === false ? (
            <div className="informe-change-status text-red-400">✗ No</div>
          ) : (
            <div className="informe-change-status text-neutral-500">
              <span className="text-xs">Pendiente</span>
            </div>
          )}
        </>
      ) : (
        <>
          {novelty.hasTransfer !== undefined ? (
            <div className={`informe-change-status ${novelty.hasTransfer ? "informe-change-approved" : "text-red-400"}`}>
              {novelty.hasTransfer ? "✓ Sí" : "✗ No"}
            </div>
          ) : (
            <div className="informe-change-status text-neutral-500">
              <span className="text-xs">Pendiente</span>
            </div>
          )}
        </>
      )}
      {isSigned && (
        <div className="informe-change-details">
          <div className="informe-change-signature">{novelty.transferReviewedBy?.split("@")[0]}</div>
          <div className="text-xs text-neutral-400">
            {novelty.transferReviewedAt &&
              new Date(novelty.transferReviewedAt).toLocaleDateString("es-CO", {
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