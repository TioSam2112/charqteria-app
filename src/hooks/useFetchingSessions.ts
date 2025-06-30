import { useState, useEffect } from "react"
import { collection, query, orderBy, getDocs, onSnapshot } from "firebase/firestore"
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
    const sessionsRef = collection(db, "sessions")
    const q = query(sessionsRef, orderBy("createdAt", "desc"))
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      try {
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
    }, (err) => {
      console.error("Error en onSnapshot:", err)
      setError("Error al cargar las sesiones")
    })
    return () => unsubscribe()
  }, [])

  return { sessions, setSessions, error }
}

export default useFetchingSessions 