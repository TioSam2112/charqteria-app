import { format } from 'date-fns'
import { es } from 'date-fns/locale'
import { NoveltyOnSession } from '@/types/globals'

interface NoveltyCardProps {
  novelty: NoveltyOnSession
  onEdit: (novelty: NoveltyOnSession) => void
  onDelete: (id: string) => void
}

export const NoveltyCard = ({ novelty, onEdit, onDelete }: NoveltyCardProps) => {
  return (
    <div className="bg-white/10 border border-white/20 rounded-xl p-3 sm:p-4 md:p-5 shadow-lg flex flex-col gap-1 sm:gap-2 text-xs sm:text-sm">
      <div><span className="font-bold text-white">Registrador:</span> <span className="text-neutral-200">{novelty.registrador}</span></div>
      <div><span className="font-bold text-white">Cliente:</span> <span className="text-neutral-200">{novelty.client}</span></div>
      <div><span className="font-bold text-white">Novedad:</span> <span className="text-neutral-200">{novelty.noveltyType}</span></div>
      <div><span className="font-bold text-white">Valor:</span> <span className="text-neutral-200">${Number(novelty.value).toLocaleString('es-CO')}</span></div>
      <div><span className="font-bold text-white">Detalle:</span> <span className="text-neutral-200">{novelty.detail}</span></div>
      <div><span className="font-bold text-white">Fecha y hora:</span> <span className="text-neutral-200">{format(new Date(novelty.createdAt), "dd/MM/yyyy HH:mm", { locale: es })}</span></div>
      <div className="flex gap-1 sm:gap-2 mt-1 sm:mt-2">
        <button onClick={() => onEdit(novelty)} className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold px-2 sm:px-4 py-1 sm:py-2 rounded-xl text-xs sm:text-sm">Editar</button>
        <button onClick={() => onDelete(novelty.id)} className="bg-red-600 hover:bg-red-700 text-white font-bold px-2 sm:px-4 py-1 sm:py-2 rounded-xl text-xs sm:text-sm">Eliminar</button>
      </div>
    </div>
  )
} 