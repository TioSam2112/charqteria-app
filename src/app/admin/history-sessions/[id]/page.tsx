"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { doc, getDoc } from "firebase/firestore"
import { db } from "@/config/firebase.config"
import { format } from "date-fns"
import { es } from "date-fns/locale"
import { Button } from "@/components/helpers/components/ui/button"
import { SessionDetailsTable } from "@/components/admin/history-sessions/SessionDetailsTable"
import { InformeFinalTable } from "@/components/admin/history-sessions/InformeFinalTable"
import { ArrowLeft, FileText, User, Car, Users, AlertCircle } from "lucide-react"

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
    hasChange?: boolean
    changeReviewedBy?: string
    changeReviewedAt?: string
  }>
  route: Array<string>
  amount: number
  status: string
}

const SessionDetailsPage = () => {
  const { id } = useParams()
  const router = useRouter()
  const [session, setSession] = useState<SessionDetails | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchSessionDetails = async () => {
      try {
        setIsLoading(true)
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
              name: novelty.registrador || novelty.createdBy?.name || "",
              email: novelty.createdBy?.email || "",
            },
            client: novelty.client || "",
            population: novelty.population || "",
            value: novelty.value || 0,
            detail: novelty.detail || "",
            hasChange: novelty.hasChange,
            changeReviewedBy: novelty.changeReviewedBy,
            changeReviewedAt: novelty.changeReviewedAt,
          })),
          route: data.route || [],
          amount: data.amount || 0,
          status: data.status || "",
        })
      } catch (err) {
        console.error("Error fetching session details:", err)
        setError("Error al cargar los detalles de la sesión")
      } finally {
        setIsLoading(false)
      }
    }

    fetchSessionDetails()
  }, [id])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-neutral-950 via-neutral-900 to-black flex items-center justify-center">
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 border-2 border-yellow-500 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-white">Cargando detalles de la sesión...</p>
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-neutral-950 via-neutral-900 to-black flex items-center justify-center">
        <div className="bg-red-950/30 border border-red-500/50 text-red-300 px-8 py-6 rounded-xl backdrop-blur-xl max-w-md text-center">
          <AlertCircle className="w-12 h-12 mx-auto mb-4" />
          <h2 className="text-xl font-bold mb-2">Error</h2>
          <p>{error}</p>
          <Button onClick={() => router.back()} className="mt-4 bg-yellow-500 hover:bg-yellow-600 text-black font-bold">
            Volver
          </Button>
        </div>
      </div>
    )
  }

  if (!session) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-neutral-950 via-neutral-900 to-black flex items-center justify-center">
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 text-center">
          <FileText className="w-16 h-16 text-neutral-500 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-white mb-2">Sesión no encontrada</h2>
          <p className="text-neutral-400">La sesión que buscas no existe o ha sido eliminada.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-950 via-neutral-900 to-black">
      <div className="p-6">
        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-8 shadow-2xl">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <FileText className="w-8 h-8 text-yellow-500" />
                <h1 className="text-3xl font-bold text-white">Detalles de la Sesión</h1>
              </div>
              <p className="text-neutral-400">Creada el {format(session.createdAt, "PPP", { locale: es })}</p>
            </div>
            <Button
              variant="outline"
              className="border-yellow-500/50 text-yellow-400 hover:bg-yellow-500/10 hover:border-yellow-400 transition-all duration-300"
              onClick={() => router.back()}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Volver
            </Button>
          </div>

          {/* Informe Final */}
          <InformeFinalTable session={session} />

          {/* Información adicional */}
          {/* <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="bg-white/5 rounded-xl p-6 border border-white/10">
              <div className="flex items-center gap-3 mb-4">
                <User className="w-6 h-6 text-yellow-500" />
                <h2 className="text-xl font-semibold text-white">Información del Creador</h2>
              </div>
              <div className="space-y-3">
                <div>
                  <p className="text-neutral-400 text-sm">Nombre</p>
                  <p className="text-white font-medium">{session.creator.name}</p>
                </div>
                <div>
                  <p className="text-neutral-400 text-sm">Email</p>
                  <p className="text-white font-medium">{session.creator.email}</p>
                </div>
              </div>
            </div>

            <div className="bg-white/5 rounded-xl p-6 border border-white/10">
              <div className="flex items-center gap-3 mb-4">
                <Car className="w-6 h-6 text-yellow-500" />
                <h2 className="text-xl font-semibold text-white">Información del Vehículo</h2>
              </div>
              <div className="space-y-3">
                <div>
                  <p className="text-neutral-400 text-sm">Placa</p>
                  <p className="text-white font-medium">{session.vehicle.plate}</p>
                </div>
                <div>
                  <p className="text-neutral-400 text-sm">Modelo</p>
                  <p className="text-white font-medium">{session.vehicle.model}</p>
                </div>
              </div>
            </div>
          </div> */}

          {/* Participantes */}
          {/* <div className="bg-white/5 rounded-xl p-6 mb-8 border border-white/10">
            <div className="flex items-center gap-3 mb-6">
              <Users className="w-6 h-6 text-yellow-500" />
              <h2 className="text-xl font-semibold text-white">Participantes</h2>
            </div>
            {session.participants.length === 0 ? (
              <p className="text-neutral-400 text-center py-4">No hay participantes registrados</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {session.participants.map((participant, index) => (
                  <div key={index} className="bg-white/5 rounded-lg p-4 border border-white/10">
                    <div className="flex items-center gap-2 mb-2">
                      <User className="w-4 h-4 text-yellow-500" />
                      <p className="text-white font-medium">{participant.name}</p>
                    </div>
                    <p className="text-neutral-400 text-sm">{participant.email}</p>
                    <p className="text-neutral-400 text-sm">{participant.role}</p>
                  </div>
                ))}
              </div>
            )}
          </div> */}

          {/* Tabla de novedades */}
          {/* <div className="bg-white/5 rounded-xl overflow-hidden border border-white/10">
            <div className="p-6 border-b border-white/10">
              <div className="flex items-center gap-3">
                <FileText className="w-6 h-6 text-yellow-500" />
                <h2 className="text-xl font-semibold text-white">Novedades de la Sesión</h2>
              </div>
            </div>
            <SessionDetailsTable novelties={session.novelties} />
          </div> */}
        </div>
      </div>
    </div>
  )
}

export default SessionDetailsPage
