"use client"

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import { doc, getDoc } from "firebase/firestore"
import { db } from "@/config/firebase.config"
import { format } from "date-fns"
import { es } from "date-fns/locale"
import { Button } from "@/components/helpers/components/ui/button"
import { SessionDetailsTable } from "@/components/admin/history-sessions/SessionDetailsTable"
import { InformeFinalTable } from "@/components/admin/history-sessions/InformeFinalTable"

interface SessionDetails {
  id: string
  createdAt: Date
  creator: {
    name: string
    email: string
  }
  vehicle: {
    plate: string
    model: string
    brand: string
    year: number
  }
  participants: Array<{
    name: string
    email: string
    role: string
  }>
  novelties: Array<{
    id: string
    type: string
    description: string
    createdAt: Date
    createdBy: {
      name: string
      email: string
    }
    client: string
    population: string
    value: number
    detail: string
  }>
  route: Array<string>
  amount: number
  status: string
}

const SessionDetailsPage = () => {
  const { id } = useParams()
  const [session, setSession] = useState<SessionDetails | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchSessionDetails = async () => {
      try {
        const sessionRef = doc(db, "sessions", id as string)
        const sessionDoc = await getDoc(sessionRef)

        if (!sessionDoc.exists()) {
          setError("Sesión no encontrada")
          return
        }

        const data = sessionDoc.data()
        setSession({
          id: sessionDoc.id,
          createdAt: data.createdAt.toDate(),
          creator: {
            name: data.creatorName || "",
            email: data.creatorEmail || "",
          },
          vehicle: {
            plate: data.vehicleName || "",
            model: data.vehicleName || "",
            brand: "",
            year: 0,
          },
          participants: (data.participants || []).map((p: any) => ({
            name: p.name || p.id || "",
            email: p.email || "",
            role: p.role || "",
          })),
          novelties: (data.novelties || []).map((novelty: any, idx: number) => ({
            id: novelty.id || idx.toString(),
            type: novelty.noveltyType || novelty.type || "",
            description: novelty.detail || novelty.description || "",
            createdAt: novelty.createdAt?.toDate ? novelty.createdAt.toDate() : new Date(novelty.createdAt),
            createdBy: {
              name: novelty.registrador || (novelty.createdBy?.name) || "",
              email: novelty.createdBy?.email || "",
            },
            client: novelty.client || "",
            population: novelty.population || "",
            value: novelty.value || 0,
            detail: novelty.detail || "",
          })),
          route: data.route || [],
          amount: data.amount || 0,
          status: data.status || "",
        })
      } catch (err) {
        console.error("Error fetching session details:", err)
        setError("Error al cargar los detalles de la sesión")
      }
    }

    fetchSessionDetails()
  }, [id])

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-neutral-950 via-neutral-900 to-black p-6">
        <div className="bg-red-950/90 border border-red-500/50 text-red-300 px-6 py-4 rounded-xl backdrop-blur-xl">
          {error}
        </div>
      </div>
    )
  }

  if (!session) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-neutral-950 via-neutral-900 to-black p-6">
        <div className="text-center py-16">
          <div className="bg-white/5 rounded-2xl p-8 max-w-md mx-auto">
            <p className="text-neutral-400 text-lg">Cargando detalles de la sesión...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-950 via-neutral-900 to-black">
      <div className="p-6">
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">Detalles de la Sesión</h1>
              <p className="text-neutral-400">
                Creada el {format(session.createdAt, "PPP", { locale: es })}
              </p>
            </div>
            <Button
              variant="ghost"
              className="text-yellow-500 hover:text-yellow-400 hover:bg-yellow-500/10"
              onClick={() => window.history.back()}
            >
              Volver
            </Button>
          </div>

          {/* Informe Final */}
          <InformeFinalTable session={session} />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="bg-white/5 rounded-xl p-6">
              <h2 className="text-xl font-semibold text-white mb-4">Información del Creador</h2>
              <div className="space-y-2">
                <p className="text-neutral-300">
                  <span className="text-neutral-400">Nombre:</span> {session.creator.name}
                </p>
                <p className="text-neutral-300">
                  <span className="text-neutral-400">Email:</span> {session.creator.email}
                </p>
              </div>
            </div>

            <div className="bg-white/5 rounded-xl p-6">
              <h2 className="text-xl font-semibold text-white mb-4">Información del Vehículo</h2>
              <div className="space-y-2">
                <p className="text-neutral-300">
                  <span className="text-neutral-400">Placa:</span> {session.vehicle.plate}
                </p>
                <p className="text-neutral-300">
                  <span className="text-neutral-400">Modelo:</span> {session.vehicle.model}
                </p>
                <p className="text-neutral-300">
                  <span className="text-neutral-400">Marca:</span> {session.vehicle.brand}
                </p>
                <p className="text-neutral-300">
                  <span className="text-neutral-400">Año:</span> {session.vehicle.year}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white/5 rounded-xl p-6 mb-8">
            <h2 className="text-xl font-semibold text-white mb-4">Participantes</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {session.participants.map((participant, index) => (
                <div key={index} className="bg-white/5 rounded-lg p-4">
                  <p className="text-neutral-300 font-medium">{participant.name}</p>
                  <p className="text-neutral-400 text-sm">{participant.email}</p>
                  <p className="text-neutral-400 text-sm">{participant.role}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white/5 rounded-xl overflow-hidden">
            <h2 className="text-xl font-semibold text-white p-6 border-b border-white/10">
              Novedades de la Sesión
            </h2>
            <SessionDetailsTable novelties={session.novelties} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default SessionDetailsPage 