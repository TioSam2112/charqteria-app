"use client"

import { useState } from "react"
import Link from "next/link"
import { NoveltiesTable } from "@/components/admin/novelties/NoveltiesTable"
import { DeleteNoveltyDialog } from "@/components/admin/novelties/DeleteNoveltyDialog"
import { useRouter } from "next/navigation"
import { Button } from "@/components/helpers/components/ui/button"
import useFetchingNovelties from "@/hooks/useFetchingNovelties"
import useNovelties from "@/hooks/useNovelties"

const NoveltiesPage = () => {
  const router = useRouter()
  const [noveltyToDelete, setNoveltyToDelete] = useState<string | null>(null)
  const { novelties, setNovelties, error } = useFetchingNovelties()
  const { deleteNovelty } = useNovelties()

  const handleEdit = (noveltyId: string) => {
    router.push(`/admin/novelties/${noveltyId}/edit`)
  }

  const handleDelete = (noveltyId: string) => {
    setNoveltyToDelete(noveltyId)
  }

  const handleDeleteConfirm = async (confirmed: boolean) => {
    if (confirmed && noveltyToDelete) {
      try {
        await deleteNovelty(noveltyToDelete)
        setNoveltyToDelete(null)
        setNovelties((prev) => prev.filter((n) => n.id !== noveltyToDelete))
      } catch (error: any) {
        console.error("Error deleting novelty:", error)
      }
    } else {
      setNoveltyToDelete(null)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-950 via-neutral-900 to-black">
      <div className="p-6">
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">Gestión de Novedades</h1>
              <p className="text-neutral-400">Administra los tipos de novedades del sistema</p>
            </div>
            <Button className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-6 py-3 rounded-xl transition-all duration-300">
              <Link href="/admin/novelties/new">Crear nueva novedad</Link>
            </Button>
          </div>

          {novelties.length === 0 ? (
            <div className="text-center py-16">
              <div className="bg-white/5 rounded-2xl p-8 max-w-md mx-auto">
                <p className="text-neutral-400 text-lg mb-4">No hay novedades registradas</p>
                <Button className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold">
                  <Link href="/admin/novelties/new">Crear primera novedad</Link>
                </Button>
              </div>
            </div>
          ) : (
            <div className="bg-white/5 rounded-xl overflow-hidden">
              <NoveltiesTable novelties={novelties} onEdit={handleEdit} onDelete={handleDelete} />
            </div>
          )}
        </div>

        {error && (
          <div className="fixed bottom-4 right-4 bg-red-950/90 border border-red-500/50 text-red-300 px-6 py-4 rounded-xl backdrop-blur-xl">
            {error}
          </div>
        )}

        <DeleteNoveltyDialog
          isOpen={!!noveltyToDelete}
          onClose={() => setNoveltyToDelete(null)}
          onConfirm={handleDeleteConfirm}
        />
      </div>
    </div>
  )
}

export default NoveltiesPage