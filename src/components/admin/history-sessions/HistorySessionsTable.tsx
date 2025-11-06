"use client"

import { Button } from "@/components/helpers/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/helpers/components/ui/table"
import { format } from "date-fns"
import { es } from "date-fns/locale"
import { Calendar, User, Car, Users, FileText, Eye, CheckCircle, Clock, Trash2, MapPin } from "lucide-react"
import { useState } from "react"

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

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      active: { color: "bg-green-500/20 text-green-400 border-green-500/30", icon: Clock },
      completed: { color: "bg-blue-500/20 text-blue-400 border-blue-500/30", icon: CheckCircle },
      cancelled: { color: "bg-red-500/20 text-red-400 border-red-500/30", icon: Clock },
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
            <TableHead className="text-yellow-400 font-semibold min-width-cell-sm text-center">
              <div className="flex items-center gap-2 justify-center">
                <FileText className="w-3 h-3 sm:w-4 sm:h-4" />
                <span className="hidden sm:inline">Novedades</span>
                <span className="sm:hidden">Nov</span>
              </div>
            </TableHead>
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
              <TableCell className="text-center">
                <div className="responsive-button-group flex justify-center">
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-yellow-500/50 text-black hover:bg-yellow-500/10 hover:border-yellow-400 hover:text-yellow-400 transition-all duration-300 text-xs sm:text-sm cursor-pointer"
                    onClick={() => onViewDetails(session.id)}
                  >
                    <Eye className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                    <span className="hidden sm:inline">Ver detalles</span>
                    <span className="sm:hidden">Ver</span>
                  </Button>
                  <Button
                    variant="destructive"
                    size="sm"
                    className="bg-red-600/20 border-red-500/50 text-red-400 hover:bg-red-600/30 hover:border-red-400 transition-all duration-300 text-xs sm:text-sm cursor-pointer"
                    onClick={() => onDelete(session.id)}
                  >
                    <Trash2 className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                    <span className="hidden sm:inline">Eliminar</span>
                    <span className="sm:hidden">Del</span>
                  </Button>
                </div>
              </TableCell>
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
