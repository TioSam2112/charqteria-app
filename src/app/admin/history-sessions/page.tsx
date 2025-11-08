"use client"
import { useState, useEffect, Suspense } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { HistorySessionsTable } from "@/components/admin/history-sessions/HistorySessionsTable"
import { DeleteSessionDialog } from "@/components/admin/history-sessions/DeleteSessionDialog"
import useFetchingSessions from "@/hooks/useFetchingSessions"
import { useSession } from "@/hooks/useSession"
import { History, FileText, XCircle, Loader2 } from "lucide-react"

// Componente que usa useSearchParams
const HistorySessionsContent = () => {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { sessions, error } = useFetchingSessions()
  const [sessionToDelete, setSessionToDelete] = useState<string | null>(null)
  const { deleteSession } = useSession(sessionToDelete || "")
  
  // Obtener la página actual de la URL o usar 0 por defecto
  const currentPage = parseInt(searchParams.get('page') || '0', 10)
  
  // Manejar cambio de página
  const handlePageChange = (newPage: number) => {
    const params = new URLSearchParams(searchParams.toString())
    params.set('page', newPage.toString())
    router.push(`?${params.toString()}`, { scroll: false })
  }

  const handleViewDetails = (sessionId: string) => {
    // Guardar la página actual en el sessionStorage antes de navegar
    sessionStorage.setItem('lastPage', currentPage.toString())
    router.push(`/admin/history-sessions/${sessionId}`)
  }

  const handleDelete = (sessionId: string) => {
    setSessionToDelete(sessionId)
  }

  const handleDeleteConfirm = async (confirmed: boolean) => {
    if (confirmed && sessionToDelete) {
      try {
        await deleteSession()
        setSessionToDelete(null)
        router.refresh()
      } catch (error) {
        console.error("Error eliminando sesión:", error)
        setSessionToDelete(null)
      }
    } else {
      setSessionToDelete(null)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-950 via-neutral-900 to-black">
      <div className="responsive-container">
        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-4 sm:p-6 lg:p-8 shadow-2xl">
          <div className="responsive-header mb-6 sm:mb-8">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <History className="w-6 h-6 sm:w-8 sm:h-8 text-yellow-500" />
                <h1 className="responsive-title font-bold text-white">Historial de Sesiones</h1>
              </div>
              <p className="text-neutral-400 text-sm sm:text-base">
                Visualiza el historial de todas las sesiones realizadas
              </p>
            </div>
          </div>

          {sessions.length === 0 ? (
            <div className="text-center py-8 sm:py-16">
              <div className="responsive-state-container bg-white/5 rounded-2xl border border-white/10">
                <FileText className="w-12 h-12 sm:w-16 sm:h-16 text-neutral-500 mx-auto mb-4" />
                <p className="text-neutral-400 text-base sm:text-lg mb-2">No hay sesiones registradas</p>
                <p className="text-neutral-500 text-sm">Las sesiones aparecerán aquí una vez que se creen</p>
              </div>
            </div>
          ) : (
            <div className="bg-white/5 rounded-xl overflow-hidden border border-white/10">
              <HistorySessionsTable
                sessions={sessions}
                onViewDetails={handleViewDetails}
                onDelete={handleDelete}
                currentPage={currentPage}
                onPageChange={handlePageChange}
              />
            </div>
          )}
        </div>

        <DeleteSessionDialog
          isOpen={!!sessionToDelete}
          onClose={() => setSessionToDelete(null)}
          onConfirm={handleDeleteConfirm}
        />

        {error && (
          <div className="fixed bottom-4 right-4 left-4 sm:left-auto max-w-sm sm:max-w-none bg-red-950/90 border border-red-500/50 text-red-300 px-4 sm:px-6 py-3 sm:py-4 rounded-xl backdrop-blur-xl shadow-2xl">
            <div className="flex items-center gap-2">
              <XCircle className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
              <span className="text-sm sm:text-base">{error}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

// Componente principal que envuelve el contenido en un Suspense
const HistorySessionsPage = () => {
  return (
    <Suspense fallback={
      <div className="flex justify-center items-center h-64">
        <Loader2 className="h-8 w-8 animate-spin text-yellow-500" />
      </div>
    }>
      <HistorySessionsContent />
    </Suspense>
  )
}

export default HistorySessionsPage
