import { useState, useEffect } from "react"
import { collection, query, orderBy, getDocs, onSnapshot } from "firebase/firestore"
import { db } from "@/config/firebase.config"
import { Population } from "@/types/globals"

interface Session {
  id: string
  createdAt: Date
  status: string
  creatorName: string
  creatorId: string
  vehicleName: string
  participants: number
  novelties: number
  route?: string[] // <-- Añadido para que la tabla reciba los nombres
}

const useFetchingSessions = () => {
  const [sessions, setSessions] = useState<Session[]>([])
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let populationsMap: Record<string, string> = {}

    // Función para obtener las poblaciones y crear un mapa id->nombre
    const fetchPopulationsMap = async () => {
      const populationsSnapshot = await getDocs(collection(db, "populations"))
      const populationsData = populationsSnapshot.docs.map((doc) => ({
        id: doc.id,
        ...(doc.data() as Population),
      }))
      populationsMap = populationsData.reduce((acc, pop) => {
        acc[pop.id] = pop.name
        return acc
      }, {} as Record<string, string>)
    }

    const fetchSessions = async () => {
      try {
        await fetchPopulationsMap()
        const sessionsRef = collection(db, "sessions")
        const q = query(sessionsRef, orderBy("createdAt", "desc"))
        onSnapshot(q, (querySnapshot) => {
          try {
            const sessionsData = querySnapshot.docs.map((doc) => {
              const data = doc.data()
              const participants = Array.isArray(data.participants) ? data.participants : []
              const novelties = Array.isArray(data.novelties) ? data.novelties : []
              // Mapear los IDs de la ruta a nombres
              let routeNames: string[] = []
              if (Array.isArray(data.route)) {
                routeNames = data.route.map((id: string) => populationsMap[id] || id)
              }
              return {
                id: doc.id,
                createdAt: data.createdAt?.toDate() || new Date(),
                status: data.status || "No disponible",
                creatorName: data.creatorName || "No disponible",
                creatorId: data.creatorId || "No disponible",
                vehicleName: data.vehicleName || "No disponible",
                participants: participants.length,
                novelties: novelties.length,
                route: routeNames,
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
      } catch (err) {
        setError("Error al cargar las sesiones o poblaciones")
      }
    }

    fetchSessions()
    // No hay return de unsubscribe porque onSnapshot está dentro de fetchSessions
  }, [])

  return { sessions, setSessions, error }
}

export default useFetchingSessions 