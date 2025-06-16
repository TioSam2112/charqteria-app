"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/helpers/components/ui/button"
import { HistorySessionsTable } from "@/components/admin/history-sessions/HistorySessionsTable"
import useFetchingSessions from "@/hooks/useFetchingSessions"

const HistorySessionsPage = () => {
  const router = useRouter()
  const { sessions, error } = useFetchingSessions()

  const handleViewDetails = (sessionId: string) => {
    router.push(`/admin/history-sessions/${sessionId}`)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-950 via-neutral-900 to-black">
      <div className="p-6">
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">Historial de Sesiones</h1>
              <p className="text-neutral-400">Visualiza el historial de todas las sesiones realizadas</p>
            </div>
          </div>

          {sessions.length === 0 ? (
            <div className="text-center py-16">
              <div className="bg-white/5 rounded-2xl p-8 max-w-md mx-auto">
                <p className="text-neutral-400 text-lg">No hay sesiones registradas</p>
              </div>
            </div>
          ) : (
            <div className="bg-white/5 rounded-xl overflow-hidden">
              <HistorySessionsTable sessions={sessions} onViewDetails={handleViewDetails} />
            </div>
          )}
        </div>

        {error && (
          <div className="fixed bottom-4 right-4 bg-red-950/90 border border-red-500/50 text-red-300 px-6 py-4 rounded-xl backdrop-blur-xl">
            {error}
          </div>
        )}
      </div>
    </div>
  )
}

export default HistorySessionsPage
