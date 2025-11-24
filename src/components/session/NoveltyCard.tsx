import { memo } from "react"
import { format } from "date-fns"
import { es } from "date-fns/locale"
import type { NoveltyOnSession } from "@/types/globals"
import { User, FileText, DollarSign, Calendar, Edit, Trash2, Clock } from "lucide-react"

interface NoveltyCardProps {
  novelty: NoveltyOnSession
  onEdit: (novelty: NoveltyOnSession) => void
  onDelete: (id: string) => void
  currentUser: string
}

export const NoveltyCard = memo(({ novelty, onEdit, onDelete, currentUser }: NoveltyCardProps) => {
  const isCreator = currentUser === novelty.registrador

  return (
    <div className="relative backdrop-blur-xl bg-white/10 border border-white/20 rounded-xl p-5 shadow-lg hover:bg-white/15 transition-all duration-300">
      {novelty.isPending && (
        <div className="absolute top-2 right-2 bg-yellow-600/50 text-yellow-300 text-xs font-bold px-2 py-1 rounded-full border border-yellow-500/60">
          Pendiente
        </div>
      )}
      <div className="flex flex-col gap-3 text-sm">
        <div className="flex items-center gap-2">
          <User className="w-4 h-4 text-yellow-500" />
          <span className="font-bold text-white">Registrador:</span>
          <span className="text-neutral-200">{novelty.registrador}</span>
        </div>
        <div className="flex items-center gap-2">
          <User className="w-4 h-4 text-yellow-500" />
          <span className="font-bold text-white">Cliente:</span>
          <span className="text-neutral-200">{novelty.client}</span>
        </div>
        <div className="flex items-center gap-2">
          <FileText className="w-4 h-4 text-yellow-500" />
          <span className="font-bold text-white">Novedad:</span>
          <span className="text-neutral-200">{novelty.noveltyType}</span>
        </div>
        <div className="flex items-center gap-2">
          <DollarSign className="w-4 h-4 text-yellow-500" />
          <span className="font-bold text-white">Valor:</span>
          <span className="text-green-400 font-semibold">${Number(novelty.value).toLocaleString("es-CO")}</span>
        </div>
        <div className="flex items-start gap-2">
          <FileText className="w-4 h-4 text-yellow-500 mt-0.5" />
          <span className="font-bold text-white">Detalle:</span>
          <span className="text-neutral-200 flex-1">{novelty.detail}</span>
        </div>
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-yellow-500" />
          <span className="font-bold text-white">Fecha:</span>
          <span className="text-neutral-200">
            {format(new Date(novelty.createdAt || new Date()), "dd/MM/yyyy HH:mm", { locale: es })}
          </span>
        </div>
        {novelty.updatedAt && (
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-yellow-500" />
            <span className="font-bold text-white">Actualizado:</span>
            <span className="text-neutral-200">
              {format(new Date(novelty.updatedAt), "dd/MM/yyyy HH:mm", { locale: es })}
            </span>
          </div>
        )}
      </div>
      {isCreator && (
        <div className="flex gap-2 mt-4 pt-4 border-t border-white/20">
          <button
            onClick={() => onEdit(novelty)}
            className="flex items-center gap-2 bg-yellow-500 hover:bg-yellow-600 text-black font-bold px-4 py-2 rounded-xl text-sm transition-all duration-300 flex-1 justify-center cursor-pointer"
          >
            <Edit className="w-4 h-4" />
            Editar
          </button>
          <button
            onClick={() => onDelete(novelty.id)}
            className="flex items-center gap-2 bg-red-600/20 border border-red-500/50 text-red-400 hover:bg-red-600/30 hover:border-red-400 font-bold px-4 py-2 rounded-xl text-sm transition-all duration-300 flex-1 justify-center cursor-pointer"
          >
            <Trash2 className="w-4 h-4" />
            Eliminar
          </button>
        </div>
      )}
    </div>
  )
})

NoveltyCard.displayName = "NoveltyCard"
