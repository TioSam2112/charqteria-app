"use client"

import { Button } from "@/components/helpers/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/helpers/components/ui/table"
import type { User } from "@/types/globals"

interface UsersTableProps {
  users: User[]
  onEdit: (userId: string) => void
  onDelete: (userId: string) => void
}

export const UsersTable = ({ users, onEdit, onDelete }: UsersTableProps) => {
  return (
    <div className="overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="border-white/10 hover:bg-white/5">
            <TableHead className="text-center text-yellow-400 font-semibold">ID</TableHead>
            <TableHead className="text-center text-yellow-400 font-semibold">Usuario</TableHead>
            <TableHead className="text-center text-yellow-400 font-semibold">Correo</TableHead>
            <TableHead className="text-center text-yellow-400 font-semibold">Contraseña</TableHead>
            <TableHead className="text-center text-yellow-400 font-semibold">Rol</TableHead>
            <TableHead className="text-center text-yellow-400 font-semibold">Acciones</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {users.map((user) => (
            <TableRow key={user.id} className="border-white/10 hover:bg-white/5 transition-colors duration-200">
              <TableCell className="text-center text-neutral-300">{user.id}</TableCell>
              <TableCell className="text-center text-white font-medium">{user.name}</TableCell>
              <TableCell className="text-center text-neutral-300">{user.email}</TableCell>
              <TableCell className="text-center text-neutral-500">{user.password}</TableCell>
              <TableCell className="text-center">
                <span
                  className={`px-2 py-1 rounded-full text-xs font-medium ${
                    user.rol === "admin"
                      ? "bg-yellow-500/20 text-yellow-400 border border-yellow-500/30"
                      : user.rol === "control_cambios"
                      ? "bg-green-500/20 text-green-400 border border-green-500/30"
                      : "bg-blue-500/20 text-blue-400 border border-blue-500/30"
                  }`}
                >
                  {user.rol === "control_cambios" ? "Control de Cambios" : user.rol}
                </span>
              </TableCell>
              <TableCell className="text-center">
                <div className="flex gap-2 justify-center">
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-yellow-500/50 text-neutral-800 hover:bg-yellow-500/10 hover:border-yellow-400 hover:text-yellow-400 transition-all duration-300 cursor-pointer"
                    onClick={() => onEdit(user.id)}
                  >
                    Editar
                  </Button>
                  <Button
                    variant="destructive"
                    size="sm"
                    className="bg-red-600/20 border-red-500/50 text-red-400 hover:bg-red-600/30 hover:border-red-400 transition-all duration-300 cursor-pointer"
                    onClick={() => onDelete(user.id)}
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
