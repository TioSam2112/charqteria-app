import { NoveltyOnSession } from '@/types/globals'
import { NoveltyCard } from './NoveltyCard'

interface NoveltiesByPopulationProps {
  route: string[]
  noveltiesByPopulation: Record<string, NoveltyOnSession[]>
  onEdit: (novelty: NoveltyOnSession) => void
  onDelete: (id: string) => void
}

export const NoveltiesByPopulation = ({
  route,
  noveltiesByPopulation,
  onEdit,
  onDelete
}: NoveltiesByPopulationProps) => {
  return (
    <div className="mt-12">
      <h2 className="text-3xl font-bold text-white text-center mb-8">Novedades por población</h2>
      {route.map((pop: string) => (
        <div key={pop} className="mb-10">
          <h3 className="text-xl font-bold text-yellow-500 mb-4">Novedades población {pop}</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {(noveltiesByPopulation[pop]||[]).length === 0 && (
              <div className="text-neutral-400">No hay novedades registradas para esta población.</div>
            )}
            {(noveltiesByPopulation[pop]||[]).map((nov: NoveltyOnSession) => (
              <NoveltyCard
                key={nov.id}
                novelty={nov}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
} 