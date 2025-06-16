import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/helpers/components/ui/table"
import { format } from "date-fns"
import { es } from "date-fns/locale"

interface Novelty {
  id: string
  type: string
  description: string
  createdAt: Date
  createdBy: {
    name: string
    email: string
  }
}

interface SessionDetailsTableProps {
  novelties: Novelty[]
}

export const SessionDetailsTable = ({ novelties }: SessionDetailsTableProps) => {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="text-white">Fecha</TableHead>
          <TableHead className="text-white">Tipo</TableHead>
          <TableHead className="text-white">Descripción</TableHead>
          <TableHead className="text-white">Creado por</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {novelties.map((novelty) => (
          <TableRow key={novelty.id}>
            <TableCell className="text-neutral-300">
              {format(novelty.createdAt, "PPP", { locale: es })}
            </TableCell>
            <TableCell className="text-neutral-300">{novelty.type}</TableCell>
            <TableCell className="text-neutral-300">{novelty.description}</TableCell>
            <TableCell className="text-neutral-300">
              <div>
                <p className="font-medium">{novelty.createdBy.name}</p>
                <p className="text-sm text-neutral-400">{novelty.createdBy.email}</p>
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
} 