"use client"

import { useState } from "react"
import Link from "next/link"
import { PopulationsTable } from "@/components/admin/populations/PopulationsTable"
import { DeletePopulationDialog } from "@/components/admin/populations/DeletePopulationDialog"
import { useRouter } from "next/navigation"
import { Button } from "@/components/helpers/components/ui/button"
import useFetchingPopulations from "@/hooks/useFetchingPopulations"
import usePopulations from "@/hooks/usePopulations"

const PopulationsPage = () => {
  const router = useRouter()
  const [populationToDelete, setPopulationToDelete] = useState<string | null>(null)
  const { populations, setPopulations, error } = useFetchingPopulations()
  const { deletePopulation } = usePopulations()

  const handleEdit = (populationId: string) => {
    router.push(`/admin/populations/${populationId}/edit`)
  }

  const handleDelete = (populationId: string) => {
    setPopulationToDelete(populationId)
  }

  const handleDeleteConfirm = async (confirmed: boolean) => {
    if (confirmed && populationToDelete) {
      try {
        await deletePopulation(populationToDelete)
        setPopulationToDelete(null)
        setPopulations((prev) => prev.filter((p) => p.id !== populationToDelete))
      } catch (error: any) {
        console.error("Error deleting population:", error)
      }
    } else {
      setPopulationToDelete(null)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-950 via-neutral-900 to-black">
      <div className="p-6">
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">Gestión de Poblaciones</h1>
              <p className="text-neutral-400">Administra las poblaciones del sistema</p>
            </div>
            <Button className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-6 py-3 rounded-xl transition-all duration-300">
              <Link href="/admin/populations/new">Crear nueva población</Link>
            </Button>
          </div>

          {populations.length === 0 ? (
            <div className="text-center py-16">
              <div className="bg-white/5 rounded-2xl p-8 max-w-md mx-auto">
                <p className="text-neutral-400 text-lg mb-4">No hay poblaciones registradas</p>
                <Button className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold">
                  <Link href="/admin/populations/new">Crear primera población</Link>
                </Button>
              </div>
            </div>
          ) : (
            <div className="bg-white/5 rounded-xl overflow-hidden">
              <PopulationsTable populations={populations} onEdit={handleEdit} onDelete={handleDelete} />
            </div>
          )}
        </div>

        {error && (
          <div className="fixed bottom-4 right-4 bg-red-950/90 border border-red-500/50 text-red-300 px-6 py-4 rounded-xl backdrop-blur-xl">
            {error}
          </div>
        )}

        <DeletePopulationDialog
          isOpen={!!populationToDelete}
          onClose={() => setPopulationToDelete(null)}
          onConfirm={handleDeleteConfirm}
        />
      </div>
    </div>
  )
}

export default PopulationsPage
