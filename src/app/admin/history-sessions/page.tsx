"use client"
import { useRouter } from "next/navigation"
import { HistorySessionsTable } from "@/components/admin/history-sessions/HistorySessionsTable"
import useFetchingSessions from "@/hooks/useFetchingSessions"
import { History, FileText, XCircle } from "lucide-react"

const HistorySessionsPage = () => {
  const router = useRouter()
  const { sessions, error } = useFetchingSessions()

  const handleViewDetails = (sessionId: string) => {
    router.push(`/admin/history-sessions/${sessionId}`)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-950 via-neutral-900 to-black">
      <div className="p-6">
        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-8 shadow-2xl">
          <div className="flex justify-between items-center mb-8">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <History className="w-8 h-8 text-yellow-500" />
                <h1 className="text-3xl font-bold text-white">Historial de Sesiones</h1>
              </div>
              <p className="text-neutral-400">Visualiza el historial de todas las sesiones realizadas</p>
            </div>
          </div>

          {sessions.length === 0 ? (
            <div className="text-center py-16">
              <div className="bg-white/5 rounded-2xl p-8 max-w-md mx-auto border border-white/10">
                <FileText className="w-16 h-16 text-neutral-500 mx-auto mb-4" />
                <p className="text-neutral-400 text-lg mb-2">No hay sesiones registradas</p>
                <p className="text-neutral-500 text-sm">Las sesiones aparecerán aquí una vez que se creen</p>
              </div>
            </div>
          ) : (
            <div className="bg-white/5 rounded-xl overflow-hidden border border-white/10">
              <HistorySessionsTable sessions={sessions} onViewDetails={handleViewDetails} />
            </div>
          )}
        </div>

        {error && (
          <div className="fixed bottom-4 right-4 bg-red-950/90 border border-red-500/50 text-red-300 px-6 py-4 rounded-xl backdrop-blur-xl shadow-2xl">
            <div className="flex items-center gap-2">
              <XCircle className="w-5 h-5" />
              {error}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default HistorySessionsPage
