"use client"

import { Button } from "@/components/helpers/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/helpers/components/ui/table"
import type { Vehicle } from "@/types/globals"

interface VehicleTableProps {
  vehicles: Vehicle[]
  onEdit: (vehicleId: string) => void
  onDelete: (vehicleId: string) => void
}

export const VehicleTable = ({ vehicles, onEdit, onDelete }: VehicleTableProps) => {
  const getStatusBadge = (status: string) => {
    const statusConfig = {
      active: "bg-green-500/20 text-green-400 border-green-500/30",
      maintenance: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
      inactive: "bg-red-500/20 text-red-400 border-red-500/30",
    }

    const statusText = {
      active: "Activo",
      maintenance: "Mantenimiento",
      inactive: "Inactivo",
    }

    return (
      <span
        className={`px-2 py-1 rounded-full text-xs font-medium border ${statusConfig[status as keyof typeof statusConfig]}`}
      >
        {statusText[status as keyof typeof statusText]}
      </span>
    )
  }

  return (
    <div className="overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="border-white/10 hover:bg-white/5">
            <TableHead className="text-center text-yellow-400 font-semibold">ID</TableHead>
            <TableHead className="text-center text-yellow-400 font-semibold">Placa</TableHead>
            <TableHead className="text-center text-yellow-400 font-semibold">Marca</TableHead>
            <TableHead className="text-center text-yellow-400 font-semibold">Modelo</TableHead>
            <TableHead className="text-center text-yellow-400 font-semibold">Año</TableHead>
            <TableHead className="text-center text-yellow-400 font-semibold">Estado</TableHead>
            <TableHead className="text-center text-yellow-400 font-semibold">Acciones</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {vehicles.map((vehicle) => (
            <TableRow key={vehicle.id} className="border-white/10 hover:bg-white/5 transition-colors duration-200">
              <TableCell className="text-center text-neutral-300">{vehicle.id}</TableCell>
              <TableCell className="text-center text-white font-medium">{vehicle.plate}</TableCell>
              <TableCell className="text-center text-neutral-300">{vehicle.brand}</TableCell>
              <TableCell className="text-center text-neutral-300">{vehicle.model}</TableCell>
              <TableCell className="text-center text-neutral-300">{vehicle.year}</TableCell>
              <TableCell className="text-center">{getStatusBadge(vehicle.status)}</TableCell>
              <TableCell className="text-center">
                <div className="flex gap-2 justify-center">
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-yellow-500/50 text-neutral-800 hover:bg-yellow-500/10 hover:border-yellow-400 hover:text-yellow-400 transition-all duration-300 cursor-pointer"
                    onClick={() => onEdit(vehicle.id)}
                  >
                    Editar
                  </Button>
                  <Button
                    variant="destructive"
                    size="sm"
                    className="bg-red-600/20 border-red-500/50 text-red-400 hover:bg-red-600/30 hover:border-red-400 transition-all duration-300 cursor-pointer"
                    onClick={() => onDelete(vehicle.id)}
                  >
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
