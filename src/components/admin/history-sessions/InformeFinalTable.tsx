"use client"

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/helpers/components/ui/table"
import { format } from "date-fns"
import { es } from "date-fns/locale"
import { SessionSummary } from "@/components/session/SessionSummary"
import type { NoveltyOnSession } from "@/types/globals"
import { useState, useEffect } from "react"
import { doc, updateDoc, getDoc } from "firebase/firestore"
import { db } from "@/config/firebase.config"
import { auth } from "@/config/firebase.config"
import { Button } from "@/components/helpers/components/ui/button"
import { CheckCircle, Printer, FileText, Calendar, Car, User, Users, DollarSign, MapPin, XCircle } from "lucide-react"
import { ChangeCheck } from "./ChangeCheck"
import { DescriptionCell } from "./DescriptionCell"
import useUserRole from "@/hooks/useUserRole"
import { NoveltyFilter } from "./NoveltyFilter"
import useFetchingNovelties from "@/hooks/useFetchingNovelties"
import { TransferCheck } from "./TransferCheck"

interface Participant {
  name: string
  email: string
  role: string
}

interface Vehicle {
  plate: string
  model: string
  brand: string
  year: number
}

interface Novelty {
  id: string
  type: string
  description: string
  createdAt: Date
  updatedAt?: Date
  createdBy: {
    name: string
    email: string
  }
  client?: string
  population?: string
  value?: number
  detail?: string
  hasChange?: boolean
  changeReviewedBy?: string
  changeReviewedAt?: string
  hasTransfer?: boolean
  transferReviewedBy?: string
  transferReviewedAt?: string
}

interface SessionDetails {
  id: string
  createdAt: Date
  creator: {
    name: string
    email: string
  }
  vehicle: Vehicle
  participants: Participant[]
  novelties: Novelty[]
  route?: string[]
  amount?: number
  status?: string
}

interface InformeFinalTableProps {
  session: SessionDetails
}

// Utilidad para convertir a Date
function toDateSafe(value: any): Date {
  if (value instanceof Date) return value
  if (typeof value === "string") return new Date(value)
  if (value && typeof value.toDate === "function") return value.toDate() // Firestore Timestamp
  return new Date() // fallback
}

export const InformeFinalTable = ({ session }: InformeFinalTableProps) => {
  const [isReviewed, setIsReviewed] = useState(false)
  const [reviewedBy, setReviewedBy] = useState<string | null>(null)
  const [reviewedAt, setReviewedAt] = useState<string | null>(null)
  const { userRole } = useUserRole()
  const { novelties } = useFetchingNovelties()
  const [selectedNovelty, setSelectedNovelty] = useState<string[]>([])
  const [filteredNovelties, setFilteredNovelties] = useState(session.novelties)

  // Filtrar novedades cuando cambie el filtro o las novedades de la sesión
  useEffect(() => {
    if (selectedNovelty.length === 0) {
      setFilteredNovelties(session.novelties)
      return
    }
    const filtered = session.novelties.filter((novelty) => selectedNovelty.includes(novelty.type))
    setFilteredNovelties(filtered)
  }, [selectedNovelty, session.novelties])

  // Al montar, traer siempre las novedades más recientes de Firebase
  useEffect(() => {
    const fetchLatestSession = async () => {
      const sessionRef = doc(db, "sessions", session.id)
      const sessionSnap = await getDoc(sessionRef)
      if (sessionSnap.exists()) {
        const data = sessionSnap.data()
        // Mapear y combinar campos de Novelty y NoveltyOnSession (igual que handleUpdate)
        const mappedNovelties = (data.novelties || []).map((nov: any) => ({
          // Campos de Novelty
          id: nov.id,
          type: nov.type || nov.noveltyType || "",
          description: nov.description || nov.detail || "",
          createdAt: toDateSafe(nov.createdAt),
          updatedAt: nov.updatedAt ? toDateSafe(nov.updatedAt) : undefined,
          createdBy: nov.createdBy || { name: "", email: "" },
          client: nov.client || "",
          population: nov.population || "",
          value: nov.value || 0,
          detail: nov.detail || nov.description || "",
          hasChange: nov.hasChange,
          changeReviewedBy: nov.changeReviewedBy,
          changeReviewedAt: nov.changeReviewedAt,
          // Transferencia
          hasTransfer: nov.hasTransfer,
          transferReviewedBy: nov.transferReviewedBy,
          transferReviewedAt: nov.transferReviewedAt,
          // Campos de NoveltyOnSession
          registrador: nov.createdBy?.name || nov.registrador || "Sin registrador",
          noveltyType: nov.noveltyType || nov.type || "",
        }))
        setFilteredNovelties(mappedNovelties)
      }
    }
    fetchLatestSession()
  }, [session.id])

  // Agrupar novedades por población si existe el campo
  const groupedNovelties: Record<string, NoveltyOnSession[]> = {}
  filteredNovelties.forEach((nov) => {
    // Mapeo explícito para asegurar estructura
    const mapped: NoveltyOnSession = {
      id: nov.id,
      registrador: nov.createdBy?.name || nov.registrador || "Sin registrador",
      client: nov.client || "",
      population: nov.population || "",
      noveltyType: nov.type || "",
      detail: nov.detail || nov.description || "",
      value: nov.value || 0,
      createdAt: toDateSafe(nov.createdAt).toISOString(),
      updatedAt: nov.updatedAt ? toDateSafe(nov.updatedAt).toISOString() : undefined,
      hasChange: nov.hasChange,
      changeReviewedBy: nov.changeReviewedBy,
      changeReviewedAt: nov.changeReviewedAt,
      // Transferencia
      hasTransfer: nov.hasTransfer,
      transferReviewedBy: nov.transferReviewedBy,
      transferReviewedAt: nov.transferReviewedAt,
    }
    const pop = mapped.population || "Sin población"
    if (!groupedNovelties[pop]) groupedNovelties[pop] = []
    groupedNovelties[pop].push(mapped)
  })

  // Convertir las novedades al formato NoveltyOnSession
  const noveltiesOnSession: NoveltyOnSession[] = session.novelties.map((nov) => ({
    id: nov.id,
    registrador: nov.createdBy.name,
    client: nov.client || "",
    population: nov.population || "",
    noveltyType: nov.type,
    detail: nov.description,
    value: nov.value || 0,
    createdAt: toDateSafe(nov.createdAt).toISOString(),
    // Transferencia
    hasTransfer: nov.hasTransfer,
    transferReviewedBy: nov.transferReviewedBy,
    transferReviewedAt: nov.transferReviewedAt,
  }))

  // Al cargar la sesión, establecer los datos de revisión si existen
  useEffect(() => {
    if (session && (session as any).reviewed !== undefined) {
      setIsReviewed(!!(session as any).reviewed)
      setReviewedBy((session as any).reviewedBy || null)
      setReviewedAt((session as any).reviewedAt || null)
    }
  }, [session])

  const handleReview = async (checked: boolean | null) => {
    try {
      const sessionRef = doc(db, "sessions", session.id)
      if (checked === null) {
        // Quitar firma
        await updateDoc(sessionRef, {
          reviewed: false,
          reviewedBy: null,
          reviewedAt: null,
        })
        setIsReviewed(false)
        setReviewedBy(null)
        setReviewedAt(null)
      } else {
        await updateDoc(sessionRef, {
          reviewed: checked,
          reviewedBy: auth.currentUser?.email,
          reviewedAt: new Date().toISOString(),
        })
        setIsReviewed(checked)
        setReviewedBy(auth.currentUser?.email || null)
        setReviewedAt(new Date().toISOString())
      }
    } catch (error) {
      console.error("Error al actualizar el estado de revisión:", error)
    }
  }

  const handlePrint = () => {
    window.print()
  }

  const handleUpdate = async () => {
    // Obtener las novedades actualizadas de Firebase y actualizar el estado local
    try {
      const sessionRef = doc(db, "sessions", session.id)
      const sessionSnap = await getDoc(sessionRef)
      if (sessionSnap.exists()) {
        const data = sessionSnap.data()
        // Mapear y combinar campos de Novelty y NoveltyOnSession
        const mappedNovelties = (data.novelties || []).map((nov: any) => ({
          // Campos de Novelty
          id: nov.id,
          type: nov.type || nov.noveltyType || "",
          description: nov.description || nov.detail || "",
          createdAt: toDateSafe(nov.createdAt),
          updatedAt: nov.updatedAt ? toDateSafe(nov.updatedAt) : undefined,
          createdBy: nov.createdBy || { name: "", email: "" },
          client: nov.client || "",
          population: nov.population || "",
          value: nov.value || 0,
          detail: nov.detail || nov.description || "",
          hasChange: nov.hasChange,
          changeReviewedBy: nov.changeReviewedBy,
          changeReviewedAt: nov.changeReviewedAt,
          // Transferencia
          hasTransfer: nov.hasTransfer,
          transferReviewedBy: nov.transferReviewedBy,
          transferReviewedAt: nov.transferReviewedAt,
          // Campos de NoveltyOnSession
          registrador: nov.createdBy?.name || nov.registrador || "Sin registrador",
          noveltyType: nov.noveltyType || nov.type || "",
        }))
        setFilteredNovelties(mappedNovelties)
      }
    } catch (error) {
      console.error("Error al actualizar novedades:", error)
    }
  }

  const handleNoveltyChange = (noveltyArr: string[]) => {
    setSelectedNovelty(noveltyArr)
  }

  const handleClearFilter = () => {
    setSelectedNovelty([])
  }

  // Lógica de permisos para el check de revisión
  const currentUserEmail = auth.currentUser?.email
  const isControlCambios = userRole === "control_cambios"
  const isSigned = isReviewed && reviewedBy
  const isSignedByCurrentUser = isSigned && reviewedBy === currentUserEmail
  const canInteract = isControlCambios && (!isSigned || isSignedByCurrentUser)

  return (
    <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-3 sm:p-4 lg:p-5 mb-4 sm:mb-6 shadow-2xl">
      <div className="responsive-header mb-4 sm:mb-6">
        <div className="flex items-center gap-2">
          <FileText className="w-5 h-5 sm:w-7 sm:h-7 text-yellow-500" />
          <h1 className="responsive-subtitle font-bold text-white">Informe Final Poblaciones</h1>
        </div>
        <Button
          onClick={handlePrint}
          className="w-full sm:w-auto bg-yellow-500 hover:bg-yellow-600 text-black font-bold px-3 sm:px-4 py-2 rounded-xl transition-all duration-300 shadow-lg hover:shadow-yellow-500/25"
        >
          <Printer className="w-4 h-4 mr-2" />
          <span className="hidden sm:inline">Imprimir Informe</span>
          <span className="sm:hidden">Imprimir</span>
        </Button>
      </div>

      {/* Información de la sesión */}
      <div className="session-info-grid mb-4 sm:mb-6">
        <div className="bg-white/5 rounded-xl p-2 sm:p-3 border border-white/10">
          <div className="flex items-center gap-2 mb-1">
            <MapPin className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-500" />
            <p className="text-neutral-400 text-xs sm:text-sm font-medium">Rutas</p>
          </div>
          <p className="text-white font-semibold text-sm sm:text-base">{session.route?.join(" → ") || "-"}</p>
        </div>

        <div className="bg-white/5 rounded-xl p-2 sm:p-3 border border-white/10">
          <div className="flex items-center gap-2 mb-1">
            <Calendar className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-500" />
            <p className="text-neutral-400 text-xs sm:text-sm font-medium">Fecha</p>
          </div>
          <p className="text-white font-semibold text-sm sm:text-base">
            {format(session.createdAt, "d/M/yyyy", { locale: es })}
          </p>
        </div>

        <div className="bg-white/5 rounded-xl p-2 sm:p-3 border border-white/10">
          <div className="flex items-center gap-2 mb-1">
            <Car className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-500" />
            <p className="text-neutral-400 text-xs sm:text-sm font-medium">Vehículo</p>
          </div>
          <p className="text-white font-semibold text-sm sm:text-base">
            {session.vehicle.plate || session.vehicle.model}
          </p>
        </div>

        <div className="bg-white/5 rounded-xl p-2 sm:p-3 border border-white/10">
          <div className="flex items-center gap-2 mb-1">
            <User className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-500" />
            <p className="text-neutral-400 text-xs sm:text-sm font-medium">Encargado</p>
          </div>
          <p className="text-white font-semibold text-sm sm:text-base">{session.creator.name}</p>
        </div>

        <div className="bg-white/5 rounded-xl p-2 sm:p-3 border border-white/10">
          <div className="flex items-center gap-2 mb-1">
            <Users className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-500" />
            <p className="text-neutral-400 text-xs sm:text-sm font-medium">Acompañantes</p>
          </div>
          <p className="text-white font-semibold text-sm sm:text-base">
            {session.participants.map((p) => p.name).join(", ") || "Ninguno"}
          </p>
        </div>

        <div className="bg-white/5 rounded-xl p-2 sm:p-3 border border-white/10">
          <div className="flex items-center gap-2 mb-1">
            <DollarSign className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-500" />
            <p className="text-neutral-400 text-xs sm:text-sm font-medium">Total Venta</p>
          </div>
          <p className="text-yellow-400 font-bold text-base sm:text-lg">
            {session.amount ? session.amount.toLocaleString("es-CO", { style: "currency", currency: "COP" }) : "$0"}
          </p>
        </div>
      </div>

      {/* Tabla de novedades */}
      <div className="bg-white/5 rounded-xl overflow-hidden border border-white/10 mb-4 sm:mb-6 print-hide-novelties">
        <div className="p-2 sm:p-3 border-b border-white/10">
          <div className="flex flex-col gap-3">
            <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
              <FileText className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-500" />
              Detalle de Novedades
            </h3>
            <NoveltyFilter
              novelties={novelties}
              selectedNovelty={selectedNovelty}
              onNoveltyChange={handleNoveltyChange}
              onClearFilter={handleClearFilter}
            />
          </div>
        </div>
        <div className="responsive-table-container">
          <Table className="informe-table-optimized">
            <TableHeader>
              <TableRow className="border-white/10">
                <TableHead className="text-yellow-400 font-semibold informe-col-registrador">
                  <span className="text-xs sm:text-sm">Registrador</span>
                </TableHead>
                <TableHead className="text-yellow-400 font-semibold informe-col-cliente">
                  <span className="text-xs sm:text-sm">Cliente</span>
                </TableHead>
                <TableHead className="text-yellow-400 font-semibold informe-col-poblacion">
                  <span className="text-xs sm:text-sm">Población</span>
                </TableHead>
                <TableHead className="text-yellow-400 font-semibold informe-col-novedad">
                  <span className="text-xs sm:text-sm">Novedad</span>
                </TableHead>
                <TableHead className="text-yellow-400 font-semibold informe-col-valor mobile-hide-secondary">
                  <span className="text-xs sm:text-sm">Valor</span>
                </TableHead>
                <TableHead className="text-yellow-400 font-semibold informe-col-detalle">
                  <span className="text-xs sm:text-sm">Detalle</span>
                </TableHead>
                <TableHead className="text-yellow-400 font-semibold informe-col-registro mobile-hide-primary">
                  <span className="text-xs sm:text-sm">Registro</span>
                </TableHead>
                <TableHead className="text-yellow-400 font-semibold informe-col-actualizado mobile-hide-primary">
                  <span className="text-xs sm:text-sm">Actualizado</span>
                </TableHead>
                <TableHead className="text-yellow-400 font-semibold informe-col-cambio">
                  <span className="text-xs sm:text-sm">Cambio</span>
                </TableHead>
                <TableHead className="text-yellow-400 font-semibold informe-col-transferencia">
                  <span className="text-xs sm:text-sm">Transferencia</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {Object.keys(groupedNovelties).length === 0 ? (
                <TableRow>
                  <TableCell colSpan={10} className="text-center py-4 sm:py-6">
                    <div className="text-neutral-400 text-sm sm:text-base">
                      {selectedNovelty.length === 0
                        ? "No hay novedades registradas en esta sesión"
                        : `No hay novedades de tipo "${selectedNovelty.join(", ")}" en esta sesión`}
                    </div>
                  </TableCell>
                </TableRow>
              ) : (
                Object.entries(groupedNovelties).map(([population, novs]) =>
                  novs.map((nov) => (
                    <TableRow
                      key={nov.id}
                      className="border-white/10 hover:bg-yellow-500/5 transition-colors duration-200"
                    >
                      <TableCell className="text-neutral-300 informe-col-registrador">
                        <div className="informe-cell-content text-xs sm:text-sm">{nov.registrador || "-"}</div>
                      </TableCell>
                      <TableCell className="text-white font-medium informe-col-cliente">
                        <div className="informe-cell-content text-xs sm:text-sm">{nov.client || "-"}</div>
                      </TableCell>
                      <TableCell className="informe-col-poblacion">
                        <span className="px-1 sm:px-2 py-1 bg-blue-500/20 text-blue-400 rounded-full text-[10px] sm:text-xs font-medium informe-badge-wrap">
                          {population}
                        </span>
                      </TableCell>
                      <TableCell className="informe-col-novedad">
                        <span className="px-1 sm:px-2 py-1 bg-yellow-500/20 text-yellow-400 rounded-full text-[10px] sm:text-xs font-medium informe-badge-wrap">
                          {nov.noveltyType}
                        </span>
                      </TableCell>
                      <TableCell className="text-green-400 font-semibold informe-col-valor mobile-hide-secondary">
                        <div className="informe-cell-content text-xs sm:text-sm">
                          {nov.value !== undefined
                            ? nov.value.toLocaleString("es-CO", { style: "currency", currency: "COP" })
                            : "-"}
                        </div>
                      </TableCell>
                      <TableCell className="informe-col-detalle">
                        <div className="informe-cell-detalle">
                          <DescriptionCell text={nov.detail} maxLength={window.innerWidth < 768 ? 120 : 180} />
                        </div>
                      </TableCell>
                      <TableCell className="text-neutral-300 informe-col-registro mobile-hide-primary">
                        <div className="informe-cell-content text-xs">
                          {format(new Date(nov.createdAt), "dd/MM/yy HH:mm", { locale: es })}
                        </div>
                      </TableCell>
                      <TableCell className="text-neutral-300 informe-col-actualizado mobile-hide-primary">
                        <div className="informe-cell-content text-xs">
                          {nov.updatedAt ? format(new Date(nov.updatedAt), "dd/MM/yy HH:mm", { locale: es }) : "-"}
                        </div>
                      </TableCell>
                      <TableCell className="informe-col-cambio">
                        <div className="informe-change-cell">
                          <ChangeCheck
                            novelty={nov}
                            sessionId={session.id}
                            userRole={userRole}
                            onUpdate={handleUpdate}
                          />
                        </div>
                      </TableCell>
                      <TableCell className="informe-col-transferencia">
                        <div className="informe-change-cell">
                          <TransferCheck
                            novelty={nov}
                            sessionId={session.id}
                            userRole={userRole}
                            onUpdate={handleUpdate}
                          />
                        </div>
                      </TableCell>
                    </TableRow>
                  )),
                )
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* Resumen de la sesión */}
      <div className="mb-4 sm:mb-6 w-full">
        <SessionSummary initialAmount={session.amount || 0} novelties={noveltiesOnSession} />
      </div>

      {/* Sección de revisión */}
      <div className="bg-white/5 rounded-xl p-3 sm:p-4 border border-white/10 print-hide-review">
        <div className="flex flex-col gap-3">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2">
            {canInteract ? (
              <>
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="review"
                    checked={isReviewed}
                    onChange={(e) => handleReview(e.target.checked)}
                    className="w-4 h-4 sm:w-5 sm:h-5 rounded border-white/20 bg-white/5 checked:bg-yellow-500 checked:border-yellow-500 focus:ring-yellow-500 focus:ring-2"
                  />
                  <label htmlFor="review" className="text-white font-medium text-sm sm:text-base">
                    Mercancía revisada y recibida por:{" "}
                    <span className="text-yellow-400">{isSigned ? reviewedBy : currentUserEmail}</span>
                  </label>
                </div>
                {isSigned && (
                  <button
                    onClick={() => handleReview(null)}
                    className="px-2 py-1 text-xs rounded bg-neutral-700 text-neutral-300 border border-white/10 hover:bg-red-500/20 hover:text-red-400 transition-all duration-200"
                    title="Quitar firma"
                  >
                    Quitar firma
                  </button>
                )}
              </>
            ) : (
              <>
                <div className="flex items-center space-x-2">
                  <span className="w-4 h-4 sm:w-5 sm:h-5 inline-block align-middle">
                    {isReviewed ? (
                      <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-400" />
                    ) : (
                      <XCircle className="w-4 h-4 sm:w-5 sm:h-5 text-red-400" />
                    )}
                  </span>
                  <span className="text-white font-medium text-sm sm:text-base">
                    Mercancía revisada y recibida por: <span className="text-yellow-400">{reviewedBy || "-"}</span>
                  </span>
                </div>
              </>
            )}
          </div>
          {isReviewed && reviewedAt && (
            <div className="flex items-center gap-2 text-green-400 bg-green-500/10 px-2 py-1 rounded-lg border border-green-500/20 w-fit">
              <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="text-xs sm:text-sm font-medium">
                Revisado el {format(new Date(reviewedAt), "d/M/yyyy 'a las' HH:mm", { locale: es })}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Card de recibido para impresión */}
      <div className="print-signature-card flex flex-col items-start border border-black bg-white text-black w-full max-w-xs p-3 rounded mt-4">
        <div className="font-bold mb-3">Recibido conforme</div>
        <div className="w-full h-14 border-b border-black mb-2"></div>
        <div className="text-base text-black">Firma y nombre del responsable</div>
        <div className="text-sm text-neutral-600 mt-2">Fecha: ________________________</div>
      </div>
    </div>
  )
}
