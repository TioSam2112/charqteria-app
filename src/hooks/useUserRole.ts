import { useState, useEffect } from "react"
import { doc, getDoc } from "firebase/firestore"
import { db, auth } from "@/config/firebase.config"

const useUserRole = () => {
  const [userRole, setUserRole] = useState<string>("")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const getUserRole = async () => {
      if (auth.currentUser) {
        try {
          const userDoc = await getDoc(doc(db, "users", auth.currentUser.uid))
          if (userDoc.exists()) {
            setUserRole(userDoc.data().rol || "ruta")
          }
        } catch (error) {
          console.error("Error al obtener el rol del usuario:", error)
        }
      }
      setLoading(false)
    }

    getUserRole()
  }, [])

  return { userRole, loading }
}

export default useUserRole 