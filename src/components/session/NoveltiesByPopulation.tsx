import { memo, useMemo } from "react"
import type { NoveltyOnSession } from "@/types/globals"
import { NoveltyCard } from "./NoveltyCard"
import { MapPin } from "lucide-react"
import { memo } from "react"

interface NoveltiesByPopulationProps {
  route: string[]
  noveltiesByPopulation: Record<string, NoveltyOnSession[]>
  onEdit: (novelty: NoveltyOnSession) => void
  onDelete: (id: string) => void
  currentUser: string
}

<<<<<<< HEAD
export const NoveltiesByPopulation = memo(({
=======
// Memoizamos el componente NoveltyCard para evitar re-renderizados innecesarios
const MemoizedNoveltyCard = memo(NoveltyCard)

export const NoveltiesByPopulation = ({
>>>>>>> 889a5b7e133637450967ad6f01bb02802dd18a0a
  route,
  noveltiesByPopulation,
  onEdit,
  onDelete,
  currentUser,
}: NoveltiesByPopulationProps) => {
  
  // Memoizamos las rutas para evitar recálculos innecesarios
  const memoizedRoute = useMemo(() => route, [JSON.stringify(route)])
  
  // Memoizamos las novedades para evitar recálculos innecesarios
  const memoizedNovelties = useMemo(
    () => noveltiesByPopulation,
    [JSON.stringify(noveltiesByPopulation)]
  )

  return (
    <div className="mt-12">
      <div className="flex items-center gap-3 mb-8 justify-center">
        <MapPin className="w-6 h-6 text-yellow-500" />
        <h2 className="text-3xl font-bold text-white">Novedades por población</h2>
      </div>
<<<<<<< HEAD
      {route.map((pop: string) => (
        <div 
          key={pop} 
          className="mb-10"
          style={{ contentVisibility: "auto", containIntrinsicSize: "0 500px" }}
        >
          <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 shadow-lg">
            <h3 className="text-xl font-bold text-yellow-500 mb-6 flex items-center gap-2">
              <MapPin className="w-5 h-5" />
              Población: {pop}
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              {(noveltiesByPopulation[pop] || []).length === 0 && (
                <div className="col-span-full text-center py-8">
                  <div className="bg-white/5 rounded-xl p-6 border border-white/10">
                    <p className="text-neutral-400">No hay novedades registradas para esta población.</p>
=======
      {memoizedRoute.map((pop: string) => {
        const novelties = memoizedNovelties[pop] || []
        return (
          <div key={pop} className="mb-10">
            <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 shadow-lg">
              <h3 className="text-xl font-bold text-yellow-500 mb-6 flex items-center gap-2">
                <MapPin className="w-5 h-5" />
                Población: {pop}
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                {novelties.length === 0 ? (
                  <div className="col-span-full text-center py-8">
                    <div className="bg-white/5 rounded-xl p-6 border border-white/10">
                      <p className="text-neutral-400">No hay novedades registradas para esta población.</p>
                    </div>
>>>>>>> 889a5b7e133637450967ad6f01bb02802dd18a0a
                  </div>
                ) : (
                  novelties.map((nov: NoveltyOnSession) => (
                    <MemoizedNoveltyCard 
                      key={nov.id} 
                      novelty={nov} 
                      onEdit={onEdit} 
                      onDelete={onDelete} 
                      currentUser={currentUser} 
                    />
                  ))
                )}
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
})

NoveltiesByPopulation.displayName = "NoveltiesByPopulation"
