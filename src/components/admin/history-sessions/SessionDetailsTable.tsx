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
    <div className="responsive-table-container">
      <Table>
        <TableHeader>
          <TableRow className="border-white/10 hover:bg-white/5">
            <TableHead className="text-yellow-400 font-semibold min-width-cell">
              <div className="flex items-center gap-2">
                <Calendar className="w-3 h-3 sm:w-4 sm:h-4" />
                <span className="text-xs sm:text-sm">Fecha</span>
              </div>
            </TableHead>
            <TableHead className="text-yellow-400 font-semibold min-width-cell">
              <div className="flex items-center gap-2">
                <FileText className="w-3 h-3 sm:w-4 sm:h-4" />
                <span className="text-xs sm:text-sm">Tipo</span>
              </div>
            </TableHead>
            <TableHead className="text-yellow-400 font-semibold description-cell">
              <div className="flex items-center gap-2">
                <MessageSquare className="w-3 h-3 sm:w-4 sm:h-4" />
                <span className="text-xs sm:text-sm">Descripción</span>
              </div>
            </TableHead>
            <TableHead className="text-yellow-400 font-semibold min-width-cell">
              <div className="flex items-center gap-2">
                <User className="w-3 h-3 sm:w-4 sm:h-4" />
                <span className="text-xs sm:text-sm">Creado por</span>
              </div>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {novelties.map((novelty) => (
            <TableRow key={novelty.id} className="border-white/10 hover:bg-white/5 transition-colors duration-200">
              <TableCell className="text-neutral-300 mobile-table-cell">
                <div className="flex items-center gap-2">
                  <Calendar className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-500" />
                  <span className="text-xs sm:text-sm">{format(novelty.createdAt, "dd/MM/yy", { locale: es })}</span>
                </div>
              </TableCell>
              <TableCell>
                <span className="px-1 sm:px-2 py-1 bg-yellow-500/20 text-yellow-400 rounded-full text-[10px] sm:text-xs font-medium">
                  {novelty.type}
                </span>
              </TableCell>
              <TableCell className="description-cell text-neutral-300">
                <div className="text-xs sm:text-sm break-words">{novelty.description}</div>
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-2">
                  <User className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-500" />
                  <div>
                    <p className="font-medium text-white text-xs sm:text-sm">{novelty.createdBy.name}</p>
                    <p className="text-[10px] sm:text-xs text-neutral-400">{novelty.createdBy.email}</p>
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
