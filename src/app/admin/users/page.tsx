"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import useRegister from "@/hooks/useRegister"
import { collection, getDocs } from "firebase/firestore"
import { db } from "@/config/firebase.config"
import { UsersTable } from "@/components/admin/users/UserTable"
import { DeleteUserDialog } from "@/components/admin/users/DeleteUserDialog"
import type { User } from "@/types/globals"
import { Button } from "@/components/helpers/components/ui/button"
import Link from "next/link"

const UsersPage = () => {
  const router = useRouter()
  const { deleteUser } = useRegister()
  const [userToDelete, setUserToDelete] = useState<string | null>(null)
  const [error, setError] = useState("")
  const [users, setUsers] = useState<User[]>([])

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const usersSnapshot = await getDocs(collection(db, "users"))
        const usersData = usersSnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })) as User[]
        setUsers(usersData)
      } catch (error: unknown) {
        if (error instanceof Error) {
          setError("Error cargando usuarios: " + error.message)
        } else {
          setError("Error desconocido al cargar usuarios")
        }
      }
    }

    fetchUsers()
  }, [])

  const handleEdit = (userId: string) => {
    router.push(`/admin/users/${userId}/edit`)
  }

  const handleDelete = async (confirmed: boolean) => {
    if (confirmed && userToDelete) {
      try {
        await deleteUser(userToDelete)
        setUserToDelete(null)
        router.refresh()
      } catch (error: unknown) {
        if (error instanceof Error) {
          setError(error.message)
        } else {
          setError("Error desconocido al eliminar usuario")
        }
      }
    } else {
      setUserToDelete(null)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-950 via-neutral-900 to-black">
      <div className="p-6">
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">Menú de usuarios</h1>
              <p className="text-neutral-400">Gestiona los usuarios del sistema</p>
            </div>
            <Button className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-6 py-3 rounded-xl transition-all duration-300 cursor-pointer">
              <Link href="/admin/users/new">Crear nuevo usuario</Link>
            </Button>
          </div>

          <div className="bg-white/5 rounded-xl overflow-hidden">
            <UsersTable users={users} onEdit={handleEdit} onDelete={setUserToDelete} />
          </div>
        </div>

        <DeleteUserDialog isOpen={!!userToDelete} onClose={() => setUserToDelete(null)} onConfirm={handleDelete} />

        {error && (
          <div className="fixed bottom-4 right-4 bg-red-950/90 border border-red-500/50 text-red-300 px-6 py-4 rounded-xl backdrop-blur-xl">
            {error}
          </div>
        )}
      </div>
    </div>
  )
}

export default UsersPage
