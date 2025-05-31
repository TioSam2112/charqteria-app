"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/helpers/components/ui/button"
import { VehicleTable } from "@/components/admin/vehicles/VehicleTable"
import { DeleteVehicleDialog } from "@/components/admin/vehicles/DeleteVehicleDialog"
import useVehicle from "@/hooks/useVehicle"
import useFetchingVehicles from "@/hooks/useFetchingVehicles"
import Link from "next/link"

const VehiclePage = () => {
  const router = useRouter()
  const { vehicles, error, setVehicles } = useFetchingVehicles()
  const [vehicleToDelete, setVehicleToDelete] = useState<string | null>(null)
  const { deleteVehicle } = useVehicle()

  const handleEdit = (vehicleId: string) => {
    router.push(`/admin/vehicles/${vehicleId}/edit`)
  }

  const handleDelete = (vehicleId: string) => {
    setVehicleToDelete(vehicleId)
  }

  const handleDeleteConfirm = async (confirmed: boolean) => {
    if (confirmed && vehicleToDelete) {
      try {
        await deleteVehicle(vehicleToDelete)
        setVehicleToDelete(null)
        setVehicles((prev) => prev.filter((v) => v.id !== vehicleToDelete))
      } catch (error: any) {
        console.error("Error deleting vehicle:", error)
      }
    } else {
      setVehicleToDelete(null)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-950 via-neutral-900 to-black">
      <div className="p-6">
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">Gestión de Vehículos</h1>
              <p className="text-neutral-400">Administra la flota de vehículos</p>
            </div>
            <Button className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-6 py-3 rounded-xl transition-all duration-300">
              <Link href="/admin/vehicles/new">Crear nuevo vehículo</Link>
            </Button>
          </div>

          {vehicles.length === 0 ? (
            <div className="text-center py-16">
              <div className="bg-white/5 rounded-2xl p-8 max-w-md mx-auto">
                <p className="text-neutral-400 text-lg mb-4">No hay vehículos registrados</p>
                <Button className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold">
                  <Link href="/admin/vehicles/new">Crear primer vehículo</Link>
                </Button>
              </div>
            </div>
          ) : (
            <div className="bg-white/5 rounded-xl overflow-hidden">
              <VehicleTable vehicles={vehicles} onEdit={handleEdit} onDelete={handleDelete} />
            </div>
          )}
        </div>

        {error && (
          <div className="fixed bottom-4 right-4 bg-red-950/90 border border-red-500/50 text-red-300 px-6 py-4 rounded-xl backdrop-blur-xl">
            {error}
          </div>
        )}

        <DeleteVehicleDialog
          isOpen={!!vehicleToDelete}
          onClose={() => setVehicleToDelete(null)}
          onConfirm={handleDeleteConfirm}
        />
      </div>
    </div>
  )
}

export default VehiclePage
