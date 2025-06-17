import { Button } from "@/components/helpers/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/helpers/components/ui/table"
import { format } from "date-fns"
import { es } from "date-fns/locale"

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
}

export const HistorySessionsTable = ({ sessions, onViewDetails }: HistorySessionsTableProps) => {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="text-white">Fecha</TableHead>
          <TableHead className="text-white">Creador</TableHead>
          <TableHead className="text-white">Estado</TableHead>
          <TableHead className="text-white">Vehículo</TableHead>
          <TableHead className="text-white">Participantes</TableHead>
          <TableHead className="text-white">Novedades</TableHead>
          <TableHead className="text-white">Acciones</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {sessions.map((session) => (
          <TableRow key={session.id}>
            <TableCell className="text-neutral-300">
              {session.createdAt ? format(new Date(session.createdAt), "PPP", { locale: es }) : "-"}
            </TableCell>
            <TableCell className="text-neutral-300">{session.creatorName}</TableCell>
            <TableCell className="text-neutral-300">{session.status}</TableCell>
            <TableCell className="text-neutral-300">{session.vehicleName}</TableCell>
            <TableCell className="text-neutral-300">{session.participants}</TableCell>
            <TableCell className="text-neutral-300">{session.novelties}</TableCell>
            <TableCell>
              <Button
                variant="ghost"
                className="text-yellow-500 hover:text-yellow-400 hover:bg-yellow-500/10"
                onClick={() => onViewDetails(session.id)}
              >
                Ver detalles
              </Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
} 