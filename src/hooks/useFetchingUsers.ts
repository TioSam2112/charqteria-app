import { useEffect, useState } from "react"
import { collection, getDocs } from "firebase/firestore"
import { db } from "@/config/firebase.config"
import type { User } from "@/types/globals"

// Obtiene usuarios desde Firestore.
// Devuelve también cualquier campo adicional como createdAt si existe.
export type UserWithMeta = User & { createdAt?: any }

const useFetchingUsers = () => {
  const [users, setUsers] = useState<UserWithMeta[]>([])
  const [error, setError] = useState<string>("")

  const fetchUsers = async () => {
    try {
      const usersSnapshot = await getDocs(collection(db, "users"))
      const usersData = usersSnapshot.docs.map((doc) => ({
        id: doc.id,
        ...(doc.data() as Omit<UserWithMeta, "id">),
      })) as UserWithMeta[]
      setUsers(usersData)
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError("Error cargando usuarios: " + err.message)
      } else {
        setError("Error desconocido al cargar usuarios")
      }
    }
  }

  useEffect(() => {
    fetchUsers()
  }, [])

  return { users, error, setUsers }
}

export default useFetchingUsers

