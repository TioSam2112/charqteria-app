import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/helpers/components/ui/table"
import { format } from "date-fns"
import { es } from "date-fns/locale"

interface Participant {
  name: string
  email: string
  role: string
}

interface Vehicle {
  plate: string
  model: string
  brand: string
  year: number
}

interface Novelty {
  id: string
  type: string
  description: string
  createdAt: Date
  createdBy: {
    name: string
    email: string
  }
  client?: string
  population?: string
  value?: number
  detail?: string
}

interface SessionDetails {
  id: string
  createdAt: Date
  creator: {
    name: string
    email: string
  }
  vehicle: Vehicle
  participants: Participant[]
  novelties: Novelty[]
  route?: string[]
  amount?: number
  status?: string
}

interface InformeFinalTableProps {
  session: SessionDetails
}

export const InformeFinalTable = ({ session }: InformeFinalTableProps) => {
  // Agrupar novedades por población si existe el campo
  const groupedNovelties: Record<string, Novelty[]> = {}
  session.novelties.forEach(nov => {
    const pop = nov.population || "Sin población"
    if (!groupedNovelties[pop]) groupedNovelties[pop] = []
    groupedNovelties[pop].push(nov)
  })

  return (
    <div className="bg-white/5 rounded-2xl p-8 mb-8 border border-white/10">
      <h1 className="text-3xl font-bold text-white mb-6 text-center">Informe Final Poblaciones</h1>
      <div className="flex flex-wrap justify-between items-center mb-6 gap-4">
        <div>
          <p className="text-neutral-400 text-sm">Rutas</p>
          <p className="text-white font-semibold">{session.route?.join(" - ") || "-"}</p>
        </div>
        <div>
          <p className="text-neutral-400 text-sm">Fecha</p>
          <p className="text-white font-semibold">{format(session.createdAt, "d/M/yyyy", { locale: es })}</p>
        </div>
        <div>
          <p className="text-neutral-400 text-sm">Vehículo</p>
          <p className="text-white font-semibold">{session.vehicle.plate || session.vehicle.model}</p>
        </div>
        <div>
          <p className="text-neutral-400 text-sm">Encargado</p>
          <p className="text-white font-semibold">{session.creator.name}</p>
        </div>
        <div>
          <p className="text-neutral-400 text-sm">Acompañantes</p>
          <p className="text-white font-semibold">{session.participants.map(p => p.name).join(" - ")}</p>
        </div>
        <div>
          <p className="text-neutral-400 text-sm">Total Venta Informe</p>
          <p className="text-yellow-400 font-bold text-lg">{session.amount ? session.amount.toLocaleString("es-CO", { style: "currency", currency: "COP" }) : "$0"}</p>
        </div>
      </div>
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="text-white">Registrador</TableHead>
              <TableHead className="text-white">Cliente</TableHead>
              <TableHead className="text-white">Población</TableHead>
              <TableHead className="text-white">Novedad</TableHead>
              <TableHead className="text-white">Valor</TableHead>
              <TableHead className="text-white">Detalle</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {Object.entries(groupedNovelties).map(([population, novs]) =>
              novs.map((nov, idx) => (
                <TableRow key={nov.id} className="hover:bg-yellow-500/5">
                  <TableCell className="text-neutral-300">{nov.createdBy?.name || "-"}</TableCell>
                  <TableCell className="text-neutral-300">{nov.client || "-"}</TableCell>
                  <TableCell className="text-neutral-300">{population}</TableCell>
                  <TableCell className="text-neutral-300">{nov.type}</TableCell>
                  <TableCell className="text-neutral-300">{nov.value !== undefined ? nov.value.toLocaleString("es-CO", { style: "currency", currency: "COP" }) : "-"}</TableCell>
                  <TableCell className="text-neutral-300">{nov.detail || nov.description || "-"}</TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
} 