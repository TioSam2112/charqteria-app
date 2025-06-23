"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/helpers/components/ui/button"
import { Input } from "@/components/helpers/components/ui/input"
import { Label } from "@/components/helpers/components/ui/label"
import { collection, getDocs, doc, updateDoc, arrayUnion } from "firebase/firestore"
import { db } from "@/config/firebase.config"
import { User } from "@/types/globals"
import { Users, Search, UserPlus, X } from "lucide-react"

interface InviteUsersDialogProps {
  isOpen: boolean
  onClose: () => void
  sessionId: string
  onInvite: () => void
}

export const InviteUsersDialog = ({ isOpen, onClose, sessionId, onInvite }: InviteUsersDialogProps) => {
  const [users, setUsers] = useState<User[]>([])
  const [filteredUsers, setFilteredUsers] = useState<User[]>([])
  const [selectedUsers, setSelectedUsers] = useState<string[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [isInviting, setIsInviting] = useState(false)

  useEffect(() => {
    if (isOpen) {
      fetchUsers()
    }
  }, [isOpen])

  useEffect(() => {
    const filtered = users.filter(user =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase())
    )
    setFilteredUsers(filtered)
  }, [users, searchTerm])

  const fetchUsers = async () => {
    try {
      setIsLoading(true)
      const usersSnapshot = await getDocs(collection(db, "users"))
      const usersData = usersSnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as User[]
      setUsers(usersData)
      setFilteredUsers(usersData)
    } catch (error) {
      console.error("Error fetching users:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleUserToggle = (userId: string) => {
    setSelectedUsers(prev =>
      prev.includes(userId)
        ? prev.filter(id => id !== userId)
        : [...prev, userId]
    )
  }

  const handleInviteUsers = async () => {
    if (selectedUsers.length === 0) return

    try {
      setIsInviting(true)
      const sessionRef = doc(db, "sessions", sessionId)
      
      // Obtener información de los usuarios seleccionados
      const selectedUsersData = users.filter(user => selectedUsers.includes(user.id))
      
      // Crear las invitaciones
      const invitations = selectedUsersData.map(user => ({
        userId: user.id,
        userName: user.name,
        userEmail: user.email,
        invitedAt: new Date(),
      }))

      // Agregar las invitaciones a la sesión
      await updateDoc(sessionRef, {
        pendingInvitations: arrayUnion(...invitations)
      })

      onInvite()
      onClose()
      setSelectedUsers([])
      setSearchTerm("")
    } catch (error) {
      console.error("Error inviting users:", error)
    } finally {
      setIsInviting(false)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 w-full max-w-2xl max-h-[80vh] overflow-hidden">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Users className="w-6 h-6 text-yellow-500" />
            <h2 className="text-2xl font-bold text-white">Invitar Usuarios</h2>
          </div>
          <Button
            onClick={onClose}
            variant="ghost"
            size="sm"
            className="text-neutral-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        {/* Buscador */}
        <div className="mb-6">
          <Label htmlFor="search" className="text-neutral-200 text-sm mb-2 block">
            Buscar usuarios
          </Label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-neutral-400" />
            <Input
              id="search"
              placeholder="Buscar por nombre o email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-black/30 border-neutral-600 text-white placeholder:text-neutral-400"
            />
          </div>
        </div>

        {/* Lista de usuarios */}
        <div className="flex-1 overflow-y-auto max-h-96 mb-6">
          {isLoading ? (
            <div className="text-center py-8">
              <div className="w-6 h-6 border-2 border-yellow-500 border-t-transparent rounded-full animate-spin mx-auto mb-2"></div>
              <p className="text-neutral-400">Cargando usuarios...</p>
            </div>
          ) : filteredUsers.length === 0 ? (
            <div className="text-center py-8">
              <Users className="w-12 h-12 text-neutral-500 mx-auto mb-2" />
              <p className="text-neutral-400">No se encontraron usuarios</p>
            </div>
          ) : (
            <div className="space-y-2">
              {filteredUsers.map((user) => (
                <div
                  key={user.id}
                  className="flex items-center gap-3 p-3 bg-white/5 rounded-lg border border-white/10 hover:bg-white/10 transition-colors"
                >
                  <input
                    type="checkbox"
                    checked={selectedUsers.includes(user.id)}
                    onChange={() => handleUserToggle(user.id)}
                    className="w-4 h-4 text-yellow-500 bg-black border-neutral-400 rounded focus:ring-yellow-500 focus:ring-2"
                  />
                  <div className="flex-1">
                    <p className="text-white font-medium">{user.name}</p>
                    <p className="text-neutral-400 text-sm">{user.email}</p>
                    <span className="inline-block px-2 py-1 bg-neutral-700 text-neutral-300 text-xs rounded-full mt-1">
                      {user.rol}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Acciones */}
        <div className="flex items-center justify-between">
          <p className="text-neutral-400 text-sm">
            {selectedUsers.length} usuario{selectedUsers.length !== 1 ? "s" : ""} seleccionado{selectedUsers.length !== 1 ? "s" : ""}
          </p>
          <div className="flex gap-3">
            <Button
              onClick={onClose}
              variant="outline"
              className="border-neutral-600 text-black hover:bg-neutral-800 hover:text-white cursor-pointer"
            >
              Cancelar
            </Button>
            <Button
              onClick={handleInviteUsers}
              disabled={selectedUsers.length === 0 || isInviting}
              className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold px-6 py-2 rounded-xl flex items-center gap-2 disabled:opacity-50 cursor-pointer"
            >
              {isInviting ? (
                <>
                  <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                  Invitando...
                </>
              ) : (
                <>
                  <UserPlus className="w-4 h-4" />
                  Invitar ({selectedUsers.length})
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
} 