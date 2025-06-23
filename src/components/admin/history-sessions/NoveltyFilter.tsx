"use client"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/helpers/components/ui/select"
import { Button } from "@/components/helpers/components/ui/button"
import { Filter, X } from "lucide-react"
import type { Novelty } from "@/types/globals"

interface NoveltyFilterProps {
  novelties: Novelty[]
  selectedNovelty: string
  onNoveltyChange: (novelty: string) => void
  onClearFilter: () => void
}

export const NoveltyFilter = ({ novelties, selectedNovelty, onNoveltyChange, onClearFilter }: NoveltyFilterProps) => {
  return (
    <div className="responsive-filter-container mb-4 sm:mb-6">
      <div className="flex items-center gap-2">
        <Filter className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-500" />
        <span className="text-white font-medium text-sm sm:text-base">
          <span className="hidden sm:inline">Filtrar por novedad:</span>
          <span className="sm:hidden">Filtrar:</span>
        </span>
      </div>

      <Select value={selectedNovelty} onValueChange={onNoveltyChange}>
        <SelectTrigger className="filter-select bg-white/5 border-white/10 text-white text-sm sm:text-base">
          <SelectValue placeholder="Todas las novedades" />
        </SelectTrigger>
        <SelectContent className="bg-black/90 border-white/10">
          <SelectItem value="all" className="text-white hover:bg-yellow-500/20 text-sm sm:text-base">
            Todas las novedades
          </SelectItem>
          {novelties.map((novelty) => (
            <SelectItem
              key={novelty.id}
              value={novelty.name}
              className="text-white hover:bg-yellow-500/20 text-sm sm:text-base"
            >
              {novelty.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {selectedNovelty !== "all" && (
        <Button
          variant="outline"
          size="sm"
          onClick={onClearFilter}
          className="border-red-500/50 text-red-400 hover:bg-red-500/10 hover:border-red-400 text-xs sm:text-sm"
        >
          <X className="w-3 h-3 sm:w-4 sm:h-4 mr-1" />
          <span className="hidden sm:inline">Limpiar</span>
          <span className="sm:hidden">X</span>
        </Button>
      )}
    </div>
  )
}
