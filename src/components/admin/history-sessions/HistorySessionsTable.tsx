"use client"

import { Button } from "@/components/helpers/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/helpers/components/ui/table"
import { format } from "date-fns"
import { es } from "date-fns/locale"
import { Calendar, User, Car, Users, FileText, Eye, CheckCircle, Clock, Trash2 } from "lucide-react"

interface Session {
  id: string
  createdAt: Date
  status: string
  creatorName: string
  creatorId: string
  vehicleName: string
  participants: number
  novelties: number
}

interface HistorySessionsTableProps {
  sessions: Session[]
  onViewDetails: (sessionId: string) => void
  onDelete: (sessionId: string) => void
}

export const HistorySessionsTable = ({ sessions, onViewDetails, onDelete }: HistorySessionsTableProps) => {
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
        className={`px-3 py-1 rounded-full text-xs font-medium border flex items-center gap-1 w-fit ${config.color}`}
      >
        <IconComponent className="w-3 h-3" />
        {status === "active" ? "Activa" : status === "completed" ? "Completada" : "Cancelada"}
      </span>
    )
  }

  return (
    <div className="overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="border-white/10 hover:bg-white/5">
            <TableHead className="text-yellow-400 font-semibold">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Fecha
              </div>
            </TableHead>
            <TableHead className="text-yellow-400 font-semibold">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4" />
                Creador
              </div>
            </TableHead>
            <TableHead className="text-yellow-400 font-semibold">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4" />
                Estado
              </div>
            </TableHead>
            <TableHead className="text-yellow-400 font-semibold">
              <div className="flex items-center gap-2">
                <Car className="w-4 h-4" />
                Vehículo
              </div>
            </TableHead>
            <TableHead className="text-yellow-400 font-semibold">
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4" />
                Participantes
              </div>
            </TableHead>
            <TableHead className="text-yellow-400 font-semibold">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4" />
                Novedades
              </div>
            </TableHead>
            <TableHead className="text-yellow-400 font-semibold">Acciones</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {sessions.map((session) => (
            <TableRow key={session.id} className="border-white/10 hover:bg-white/5 transition-colors duration-200">
              <TableCell className="text-neutral-300">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-yellow-500" />
                  {session.createdAt ? format(new Date(session.createdAt), "PPP", { locale: es }) : "-"}
                </div>
              </TableCell>
              <TableCell className="text-white font-medium">{session.creatorName}</TableCell>
              <TableCell>{getStatusBadge(session.status)}</TableCell>
              <TableCell className="text-neutral-300">{session.vehicleName}</TableCell>
              <TableCell className="text-center">
                <span className="px-2 py-1 bg-blue-500/20 text-blue-400 rounded-full text-sm font-medium">
                  {session.participants}
                </span>
              </TableCell>
              <TableCell className="text-center">
                <span className="px-2 py-1 bg-yellow-500/20 text-yellow-400 rounded-full text-sm font-medium">
                  {session.novelties}
                </span>
              </TableCell>
              <TableCell>
                <div className="flex gap-2 justify-center">
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-yellow-500/50 text-yellow-400 hover:bg-yellow-500/10 hover:border-yellow-400 transition-all duration-300"
                    onClick={() => onViewDetails(session.id)}
                  >
                    <Eye className="w-4 h-4 mr-2" />
                    Ver detalles
                  </Button>
                  <Button
                    variant="destructive"
                    size="sm"
                    className="bg-red-600/20 border-red-500/50 text-red-400 hover:bg-red-600/30 hover:border-red-400 transition-all duration-300"
                    onClick={() => onDelete(session.id)}
                  >
                    <Trash2 className="w-4 h-4 mr-2" />
                    Eliminar
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
