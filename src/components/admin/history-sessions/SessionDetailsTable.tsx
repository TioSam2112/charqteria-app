"use client"

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/helpers/components/ui/table"
import { format } from "date-fns"
import { es } from "date-fns/locale"
import { Calendar, FileText, MessageSquare, User } from "lucide-react"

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
                <FileText className="w-4 h-4" />
                Tipo
              </div>
            </TableHead>
            <TableHead className="text-yellow-400 font-semibold">
              <div className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4" />
                Descripción
              </div>
            </TableHead>
            <TableHead className="text-yellow-400 font-semibold">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4" />
                Creado por
              </div>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {novelties.map((novelty) => (
            <TableRow key={novelty.id} className="border-white/10 hover:bg-white/5 transition-colors duration-200">
              <TableCell className="text-neutral-300">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-yellow-500" />
                  {format(novelty.createdAt, "PPP", { locale: es })}
                </div>
              </TableCell>
              <TableCell>
                <span className="px-2 py-1 bg-yellow-500/20 text-yellow-400 rounded-full text-sm font-medium">
                  {novelty.type}
                </span>
              </TableCell>
              <TableCell className="text-neutral-300">{novelty.description}</TableCell>
              <TableCell>
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4 text-yellow-500" />
                  <div>
                    <p className="font-medium text-white">{novelty.createdBy.name}</p>
                    <p className="text-sm text-neutral-400">{novelty.createdBy.email}</p>
                  </div>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
