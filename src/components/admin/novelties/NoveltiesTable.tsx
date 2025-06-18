"use client"

import type { Novelty } from "@/types/globals"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/helpers/components/ui/table"
import { Button } from "@/components/helpers/components/ui/button"

interface NoveltyProps {
  novelties: Novelty[]
  onEdit: (noveltyId: string) => void
  onDelete: (noveltyId: string) => void
}

const NoveltiesTable = ({ novelties, onEdit, onDelete }: NoveltyProps) => {
  return (
    <div className="overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="border-white/10 hover:bg-white/5">
            <TableHead className="text-center text-yellow-400 font-semibold">ID</TableHead>
            <TableHead className="text-center text-yellow-400 font-semibold">Nombre</TableHead>
            <TableHead className="text-center text-yellow-400 font-semibold">Acciones</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {novelties.map((novelty) => (
            <TableRow key={novelty.id} className="border-white/10 hover:bg-white/5 transition-colors duration-200">
              <TableCell className="text-center text-neutral-300">{novelty.id}</TableCell>
              <TableCell className="text-center text-white font-medium">{novelty.name}</TableCell>
              <TableCell className="text-center">
                <div className="flex gap-2 justify-center">
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-yellow-500/50 text-neutral-800 hover:bg-yellow-500/10 hover:border-yellow-400 hover:text-yellow-400 transition-all duration-300 cursor-pointer"
                    onClick={() => onEdit(novelty.id)}
                  >
                    Editar
                  </Button>
                  <Button
                    variant="destructive"
                    size="sm"
                    className="bg-red-600/20 border-red-500/50 text-red-400 hover:bg-red-600/30 hover:border-red-400 transition-all duration-300 cursor-pointer"
                    onClick={() => onDelete(novelty.id)}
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

export { NoveltiesTable } 