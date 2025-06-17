import { useState, useEffect } from "react"
import { collection, query, orderBy, getDocs } from "firebase/firestore"
import { db } from "@/config/firebase.config"

interface Session {
  id: string
  createdAt: Date
  status: string
  creatorName: string
  creatorId: string
  vehicleName: string
  participants: number
  novelties: number
}

const useFetchingSessions = () => {
  const [sessions, setSessions] = useState<Session[]>([])
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchSessions = async () => {
      try {
        const sessionsRef = collection(db, "sessions")
        const q = query(sessionsRef, orderBy("createdAt", "desc"))
        const querySnapshot = await getDocs(q)

        const sessionsData = querySnapshot.docs.map((doc) => {
          const data = doc.data()
          const participants = Array.isArray(data.participants) ? data.participants : []
          const novelties = Array.isArray(data.novelties) ? data.novelties : []

          return {
            id: doc.id,
            createdAt: data.createdAt?.toDate() || new Date(),
            status: data.status || "No disponible",
            creatorName: data.creatorName || "No disponible",
            creatorId: data.creatorId || "No disponible",
            vehicleName: data.vehicleName || "No disponible",
            participants: participants.length,
            novelties: novelties.length,
          }
        })

        setSessions(sessionsData)
      } catch (err) {
        console.error("Error fetching sessions:", err)
        setError("Error al cargar las sesiones")
      }
    }

    fetchSessions()
  }, [])

  return { sessions, setSessions, error }
}

export default useFetchingSessions 