"use client"

import { Button } from "@/components/helpers/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/helpers/components/ui/table"
import { format } from "date-fns"
import { es } from "date-fns/locale"
import { Calendar, User, Car, Users, FileText, Eye, CheckCircle, Clock, Trash2, MapPin, RefreshCw } from "lucide-react"
import { useState } from "react"
import { doc, updateDoc } from "firebase/firestore"
import { db } from "@/config/firebase.config"
import useUserRole from "@/hooks/useUserRole"

interface Session {
  id: string
  createdAt: Date
  status: string
  creatorName: string
  creatorId: string
  vehicleName: string
  route?: string[]
  participants: number
  novelties: number
}

interface HistorySessionsTableProps {
  sessions: Session[]
  onViewDetails: (sessionId: string) => void
  onDelete: (sessionId: string) => void
  currentPage: number
  onPageChange: (page: number) => void
}

export const HistorySessionsTable = ({ 
  sessions, 
  onViewDetails, 
  onDelete, 
  currentPage, 
  onPageChange 
}: HistorySessionsTableProps) => {
  const page = currentPage
  const pageSize = 10
  const totalPages = Math.ceil(sessions.length / pageSize)
  const paginatedSessions = sessions.slice(page * pageSize, (page + 1) * pageSize)
  const { userRole, loading: loadingRole } = useUserRole()
  const [updatingSessionId, setUpdatingSessionId] = useState<string | null>(null)

  const handleUpdateStatus = async (sessionId: string, currentStatus: string) => {
    if (loadingRole) return
    if (userRole !== 'admin' && userRole !== 'control_cambios') {
      console.log('No tienes permisos para realizar esta acción')
      return
    }

    const newStatus = currentStatus === 'active' ? 'completed' : 'active'
    setUpdatingSessionId(sessionId)
    
    try {
      const sessionRef = doc(db, 'sessions', sessionId)
      await updateDoc(sessionRef, {
        status: newStatus,
        updatedAt: new Date().toISOString()
      })
    } catch (error) {
      console.error('Error al actualizar el estado de la sesión:', error)
    } finally {
      setUpdatingSessionId(null)
    }
  }

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      active: { 
        color: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30 hover:bg-yellow-500/30 transition-colors", 
        icon: Clock 
      },
      completed: { 
        color: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/30 transition-colors", 
        icon: CheckCircle 
      },
      cancelled: { 
        color: "bg-rose-500/20 text-rose-400 border-rose-500/30 hover:bg-rose-500/30 transition-colors", 
        icon: Clock 
      },
    }

    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.completed
    const IconComponent = config.icon

    return (
      <span
        className={`px-2 sm:px-3 py-1 rounded-full text-[10px] sm:text-xs font-medium border flex items-center gap-1 w-fit ${config.color}`}
      >
        <IconComponent className="w-2 h-2 sm:w-3 sm:h-3" />
        <span className="hidden sm:inline">
          {status === "active" ? "Activa" : status === "completed" ? "Completada" : "Cancelada"}
        </span>
        <span className="sm:hidden">{status === "active" ? "Act" : status === "completed" ? "Com" : "Can"}</span>
      </span>
    )
  }

  const handleNextPage = () => {
    if (page < totalPages - 1) {
      onPageChange(page + 1)
    }
  }

  const handlePrevPage = () => {
    if (page > 0) {
      onPageChange(page - 1)
    }
  }

  return (
    <div className="responsive-table-container">
      <Table>
        <TableHeader>
          <TableRow className="border-white/10 hover:bg-white/5">
            <TableHead className="text-yellow-400 font-semibold min-width-cell text-center">
              <div className="flex items-center gap-2 justify-center">
                <Calendar className="w-3 h-3 sm:w-4 sm:h-4" />
                <span className="hidden sm:inline">Fecha</span>
                <span className="sm:hidden">Fecha</span>
              </div>
            </TableHead>
            <TableHead className="text-yellow-400 font-semibold min-width-cell text-center">
              <div className="flex items-center gap-2 justify-center">
                <User className="w-3 h-3 sm:w-4 sm:h-4" />
                <span className="hidden sm:inline">Creador</span>
                <span className="sm:hidden">Creador</span>
              </div>
            </TableHead>
            <TableHead className="text-yellow-400 font-semibold min-width-cell-sm text-center">
              <div className="flex items-center gap-2 justify-center">
                <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4" />
                <span className="hidden sm:inline">Estado</span>
                <span className="sm:hidden">Est</span>
              </div>
            </TableHead>
            <TableHead className="text-yellow-400 font-semibold min-width-cell mobile-hide text-center">
              <div className="flex items-center gap-2 justify-center">
                <Car className="w-3 h-3 sm:w-4 sm:h-4" />
                Vehículo
              </div>
            </TableHead>
            <TableHead className="text-yellow-400 font-semibold min-width-cell mobile-hide text-center">
              <div className="flex items-center gap-2 justify-center">
                <MapPin className="w-3 h-3 sm:w-4 sm:h-4" />
                Poblaciones
              </div>
            </TableHead>
            <TableHead className="text-yellow-400 font-semibold min-width-cell-sm text-center">
              <div className="flex items-center gap-2 justify-center">
                <Users className="w-3 h-3 sm:w-4 sm:h-4" />
                <span className="hidden sm:inline">Participantes</span>
                <span className="sm:hidden">Part</span>
              </div>
            </TableHead>
            <TableHead className="text-yellow-400 font-semibold min-width-cell text-center">
              <div className="flex items-center gap-2 justify-center">
                <FileText className="w-3 h-3 sm:w-4 sm:h-4" />
                <span className="hidden sm:inline">Acciones</span>
                <span className="sm:hidden">Acc</span>
              </div>
            </TableHead>
            {(userRole === 'admin' || userRole === 'control_cambios') && (
              <TableHead className="text-yellow-400 font-semibold min-width-cell text-center">
                <div className="flex items-center gap-2 justify-center">
                  <RefreshCw className="w-3 h-3 sm:w-4 sm:h-4" />
                  <span className="hidden sm:inline">Estado</span>
                  <span className="sm:hidden">Est</span>
                </div>
              </TableHead>
            )}
            <TableHead className="text-yellow-400 font-semibold min-width-cell-lg text-center">Acciones</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {paginatedSessions.map((session) => (
            <TableRow key={session.id} className="border-white/10 hover:bg-white/5 transition-colors duration-200">
              <TableCell className="text-neutral-300 mobile-table-cell text-center">
                <div className="flex items-center gap-2 justify-center">
                  <Calendar className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-500" />
                  <span className="text-xs sm:text-sm">
                    {session.createdAt ? format(new Date(session.createdAt), "dd/MM/yy", { locale: es }) : "-"}
                  </span>
                </div>
              </TableCell>
              <TableCell className="text-white font-medium mobile-table-cell text-center">
                <span className="text-xs sm:text-sm">{session.creatorName}</span>
              </TableCell>
              <TableCell className="text-center">{getStatusBadge(session.status)}</TableCell>
              <TableCell className="text-neutral-300 mobile-hide mobile-table-cell text-center">
                <span className="text-xs sm:text-sm">{session.vehicleName}</span>
              </TableCell>
              <TableCell className="text-neutral-300 mobile-hide mobile-table-cell text-center">
                <span className="text-xs sm:text-sm">{session.route?.join(" → ") || "-"}</span>
              </TableCell>
              <TableCell className="text-center">
                <span className="px-1 sm:px-2 py-1 bg-blue-500/20 text-blue-400 rounded-full text-xs font-medium">
                  {session.participants}
                </span>
              </TableCell>
              <TableCell className="text-center">
                <span className="px-1 sm:px-2 py-1 bg-yellow-500/20 text-yellow-400 rounded-full text-xs font-medium">
                  {session.novelties}
                </span>
              </TableCell>
              <TableCell className="min-width-cell text-center">
                <div className="flex gap-2 justify-center">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onViewDetails(session.id)}
                    className="h-7 w-7 p-0 text-blue-400 hover:bg-blue-500/20 hover:text-blue-300 transition-colors cursor-pointer"
                    title="Ver detalles"
                  >
                    <Eye className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onDelete(session.id)}
                    className="h-7 w-7 p-0 text-rose-400 hover:bg-rose-500/20 hover:text-rose-300 transition-colors cursor-pointer"
                    title="Eliminar sesión"
                  >
                    <Trash2 className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  </Button>
                </div>
              </TableCell>
              {(userRole === 'admin' || userRole === 'control_cambios') && (
                <TableCell className="min-width-cell text-center">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleUpdateStatus(session.id, session.status)}
                    disabled={updatingSessionId === session.id}
                    className={`h-7 w-7 p-0 transition-colors cursor-pointer ${
                      session.status === 'active' 
                        ? 'text-amber-400 hover:bg-amber-500/20 hover:text-amber-300' 
                        : 'text-emerald-400 hover:bg-emerald-500/20 hover:text-emerald-300'
                    }`}
                    title={session.status === 'active' ? 'Marcar como completada' : 'Marcar como activa'}
                  >
                    {updatingSessionId === session.id ? (
                      <RefreshCw className="h-3.5 w-3.5 sm:h-4 sm:w-4 animate-spin" />
                    ) : session.status === 'active' ? (
                      <CheckCircle className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    ) : (
                      <Clock className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    )}
                  </Button>
                </TableCell>
              )}
            </TableRow>
          ))}
        </TableBody>
      </Table>
      {/* Paginación */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-2 mt-4">
          <button
            className="px-2 py-1 rounded bg-neutral-800 text-white border border-neutral-600 disabled:opacity-50"
            onClick={handlePrevPage}
            disabled={page === 0}
            title="Anterior"
          >
            &#8592; Anterior
          </button>
          <span className="text-sm text-neutral-400">
            Página {page + 1} de {totalPages}
          </span>
          <button
            className="px-2 py-1 rounded bg-neutral-800 text-white border border-neutral-600 disabled:opacity-50"
            onClick={handleNextPage}
            disabled={page === totalPages - 1}
            title="Siguiente"
          >
            Siguiente &#8594;
          </button>
        </div>
      )}
    </div>
  )
}
