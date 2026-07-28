"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { doc, getDoc } from "firebase/firestore"
import { db } from "@/config/firebase.config"
import { format } from "date-fns"
import { es } from "date-fns/locale"
import { Button } from "@/components/helpers/components/ui/button"
import { InformeFinalTable } from "@/components/admin/history-sessions/InformeFinalTable"
import { ArrowLeft, FileText, AlertCircle } from "lucide-react"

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
    updatedAt?: Date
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
  reviewed?: boolean
  reviewedBy?: string | null
  reviewedAt?: string | null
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
        throw new Error("FirebaseError: [FirebaseError: Quota exceeded for 'Read' operations in Firestore.]")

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
            updatedAt: novelty.updatedAt
              ? novelty.updatedAt.toDate
                ? novelty.updatedAt.toDate()
                : new Date(novelty.updatedAt)
              : undefined,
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
          reviewed: data.reviewed ?? false,
          reviewedBy: data.reviewedBy ?? null,
          reviewedAt: data.reviewedAt ?? null,
        })
      } catch (err) {
        console.error("Error fetching session details:", err)
        const errorMessage = err instanceof Error ? err.message : "Error al cargar los detalles de la sesión"
        setError(errorMessage)
      } finally {
        setIsLoading(false)
      }
    }

    fetchSessionDetails()
  }, [id])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-neutral-950 via-neutral-900 to-black flex items-center justify-center p-4">
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 sm:p-8 max-w-sm w-full">
          <div className="flex items-center gap-3">
            <div className="w-5 h-5 sm:w-6 sm:h-6 border-2 border-yellow-500 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-white text-sm sm:text-base">Cargando detalles de la sesión...</p>
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-neutral-950 via-neutral-900 to-black flex items-center justify-center p-4">
        <div className="bg-red-950/30 border border-red-500/50 text-red-300 px-6 sm:px-8 py-4 sm:py-6 rounded-xl backdrop-blur-xl max-w-md w-full text-center">
          <AlertCircle className="w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-4" />
          <h2 className="text-lg sm:text-xl font-bold mb-2">Error</h2>
          <p className="text-sm sm:text-base mb-4">{error}</p>
          <Button
            onClick={() => {
              const lastPage = sessionStorage.getItem('lastPage') || '0';
              router.push(`/admin/history-sessions?page=${lastPage}`);
            }}
            className="w-full sm:w-auto bg-yellow-500 hover:bg-yellow-600 text-black font-bold"
          >
            Volver
          </Button>
        </div>
      </div>
    )
  }

  if (!session) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-neutral-950 via-neutral-900 to-black flex items-center justify-center p-4">
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 sm:p-8 text-center max-w-md w-full">
          <FileText className="w-12 h-12 sm:w-16 sm:h-16 text-neutral-500 mx-auto mb-4" />
          <h2 className="text-lg sm:text-xl font-bold text-white mb-2">Sesión no encontrada</h2>
          <p className="text-neutral-400 text-sm sm:text-base">La sesión que buscas no existe o ha sido eliminada.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-950 via-neutral-900 to-black">
      <div className="responsive-container">
        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-4 sm:p-6 lg:p-8 shadow-2xl">
          <div className="responsive-header mb-6 sm:mb-8">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <FileText className="w-6 h-6 sm:w-8 sm:h-8 text-yellow-500" />
                <h1 className="responsive-title font-bold text-white">Detalles de la Sesión</h1>
              </div>
              <p className="text-neutral-400 text-sm sm:text-base">
                Creada el {format(session.createdAt, "PPP", { locale: es })}
              </p>
            </div>
            <Button
              variant="outline"
              className="w-full sm:w-auto border-yellow-500/50 text-black hover:bg-yellow-500/10 hover:border-yellow-400 hover:text-yellow-400 transition-all duration-300 cursor-pointer"
              onClick={() => {
                const lastPage = sessionStorage.getItem('lastPage') || '0';
                router.push(`/admin/history-sessions?page=${lastPage}`);
              }}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Volver
            </Button>
          </div>

          {/* Informe Final */}
          <InformeFinalTable session={session} />
        </div>
      </div>
    </div>
  )
}

export default SessionDetailsPage
