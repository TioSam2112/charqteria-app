"use client"

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/helpers/components/ui/table"
import { format } from "date-fns"
import { es } from "date-fns/locale"
import { SessionSummary } from "@/components/session/SessionSummary"
import type { NoveltyOnSession } from "@/types/globals"
import { useState } from "react"
import { doc, updateDoc } from "firebase/firestore"
import { db } from "@/config/firebase.config"
import { auth } from "@/config/firebase.config"
import { Button } from "@/components/helpers/components/ui/button"
import { CheckCircle, Printer, FileText, Calendar, Car, User, Users, DollarSign, MapPin } from "lucide-react"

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
  createdBy: {
    name: string
    email: string
  }
  client?: string
  population?: string
  value?: number
  detail?: string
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

export const InformeFinalTable = ({ session }: InformeFinalTableProps) => {
  const [isReviewed, setIsReviewed] = useState(false)

  // Agrupar novedades por población si existe el campo
  const groupedNovelties: Record<string, Novelty[]> = {}
  session.novelties.forEach((nov) => {
    const pop = nov.population || "Sin población"
    if (!groupedNovelties[pop]) groupedNovelties[pop] = []
    groupedNovelties[pop].push(nov)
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
    createdAt: nov.createdAt.toISOString(),
  }))

  const handleReview = async (checked: boolean) => {
    try {
      const sessionRef = doc(db, "sessions", session.id)
      await updateDoc(sessionRef, {
        reviewed: checked,
        reviewedBy: auth.currentUser?.email,
        reviewedAt: new Date().toISOString(),
      })
      setIsReviewed(checked)
    } catch (error) {
      console.error("Error al actualizar el estado de revisión:", error)
    }
  }

  const handlePrint = () => {
    window.print()
  }

  return (
    <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-8 mb-8 shadow-2xl">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div className="flex items-center gap-3">
          <FileText className="w-8 h-8 text-yellow-500" />
          <h1 className="text-3xl font-bold text-white">Informe Final Poblaciones</h1>
        </div>
        <Button
          onClick={handlePrint}
          className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold px-6 py-3 rounded-xl transition-all duration-300 shadow-lg hover:shadow-yellow-500/25"
        >
          <Printer className="w-4 h-4 mr-2" />
          Imprimir Informe
        </Button>
      </div>

      {/* Información de la sesión */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        <div className="bg-white/5 rounded-xl p-4 border border-white/10">
          <div className="flex items-center gap-2 mb-2">
            <MapPin className="w-4 h-4 text-yellow-500" />
            <p className="text-neutral-400 text-sm font-medium">Rutas</p>
          </div>
          <p className="text-white font-semibold">{session.route?.join(" → ") || "-"}</p>
        </div>

        <div className="bg-white/5 rounded-xl p-4 border border-white/10">
          <div className="flex items-center gap-2 mb-2">
            <Calendar className="w-4 h-4 text-yellow-500" />
            <p className="text-neutral-400 text-sm font-medium">Fecha</p>
          </div>
          <p className="text-white font-semibold">{format(session.createdAt, "d/M/yyyy", { locale: es })}</p>
        </div>

        <div className="bg-white/5 rounded-xl p-4 border border-white/10">
          <div className="flex items-center gap-2 mb-2">
            <Car className="w-4 h-4 text-yellow-500" />
            <p className="text-neutral-400 text-sm font-medium">Vehículo</p>
          </div>
          <p className="text-white font-semibold">{session.vehicle.plate || session.vehicle.model}</p>
        </div>

        <div className="bg-white/5 rounded-xl p-4 border border-white/10">
          <div className="flex items-center gap-2 mb-2">
            <User className="w-4 h-4 text-yellow-500" />
            <p className="text-neutral-400 text-sm font-medium">Encargado</p>
          </div>
          <p className="text-white font-semibold">{session.creator.name}</p>
        </div>

        <div className="bg-white/5 rounded-xl p-4 border border-white/10">
          <div className="flex items-center gap-2 mb-2">
            <Users className="w-4 h-4 text-yellow-500" />
            <p className="text-neutral-400 text-sm font-medium">Acompañantes</p>
          </div>
          <p className="text-white font-semibold">{session.participants.map((p) => p.name).join(", ") || "Ninguno"}</p>
        </div>

        <div className="bg-white/5 rounded-xl p-4 border border-white/10">
          <div className="flex items-center gap-2 mb-2">
            <DollarSign className="w-4 h-4 text-yellow-500" />
            <p className="text-neutral-400 text-sm font-medium">Total Venta</p>
          </div>
          <p className="text-yellow-400 font-bold text-lg">
            {session.amount ? session.amount.toLocaleString("es-CO", { style: "currency", currency: "COP" }) : "$0"}
          </p>
        </div>
      </div>

      

      {/* Tabla de novedades */}
      <div className="bg-white/5 rounded-xl overflow-hidden border border-white/10 mb-8">
        <div className="p-4 border-b border-white/10">
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <FileText className="w-5 h-5 text-yellow-500" />
            Detalle de Novedades
          </h3>
        </div>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-white/10">
                <TableHead className="text-yellow-400 font-semibold">Registrador</TableHead>
                <TableHead className="text-yellow-400 font-semibold">Cliente</TableHead>
                <TableHead className="text-yellow-400 font-semibold">Población</TableHead>
                <TableHead className="text-yellow-400 font-semibold">Novedad</TableHead>
                <TableHead className="text-yellow-400 font-semibold">Valor</TableHead>
                <TableHead className="text-yellow-400 font-semibold">Detalle</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {Object.entries(groupedNovelties).map(([population, novs]) =>
                novs.map((nov) => (
                  <TableRow
                    key={nov.id}
                    className="border-white/10 hover:bg-yellow-500/5 transition-colors duration-200"
                  >
                    <TableCell className="text-neutral-300">{nov.createdBy?.name || "-"}</TableCell>
                    <TableCell className="text-white font-medium">{nov.client || "-"}</TableCell>
                    <TableCell>
                      <span className="px-2 py-1 bg-blue-500/20 text-blue-400 rounded-full text-sm font-medium">
                        {population}
                      </span>
                    </TableCell>
                    <TableCell>
                      <span className="px-2 py-1 bg-yellow-500/20 text-yellow-400 rounded-full text-sm font-medium">
                        {nov.type}
                      </span>
                    </TableCell>
                    <TableCell className="text-green-400 font-semibold">
                      {nov.value !== undefined
                        ? nov.value.toLocaleString("es-CO", { style: "currency", currency: "COP" })
                        : "-"}
                    </TableCell>
                    <TableCell className="text-neutral-300">{nov.detail || nov.description || "-"}</TableCell>
                  </TableRow>
                )),
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* Resumen de la sesión */}
      <div className="mb-8 w-full">
        <SessionSummary initialAmount={session.amount || 0} novelties={noveltiesOnSession} />
      </div>

      {/* Sección de revisión */}
      <div className="bg-white/5 rounded-xl p-6 border border-white/10">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="flex items-center space-x-3">
            <input
              type="checkbox"
              id="review"
              checked={isReviewed}
              onChange={(e) => handleReview(e.target.checked)}
              className="w-5 h-5 rounded border-white/20 bg-white/5 checked:bg-yellow-500 checked:border-yellow-500 focus:ring-yellow-500 focus:ring-2"
            />
            <label htmlFor="review" className="text-white font-medium">
              Recibido y revisado por: <span className="text-yellow-400">{auth.currentUser?.email}</span>
            </label>
          </div>
          {isReviewed && (
            <div className="flex items-center gap-2 text-green-400 bg-green-500/10 px-3 py-2 rounded-lg border border-green-500/20">
              <CheckCircle className="w-5 h-5" />
              <span className="text-sm font-medium">
                Revisado el {format(new Date(), "d/M/yyyy 'a las' HH:mm", { locale: es })}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
