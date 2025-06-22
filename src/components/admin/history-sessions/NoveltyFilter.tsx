"use client"

import { useState, useEffect } from "react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/helpers/components/ui/select"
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
    <div className="flex items-center gap-4 mb-6">
      <div className="flex items-center gap-2">
        <Filter className="w-4 h-4 text-yellow-500" />
        <span className="text-white font-medium">Filtrar por novedad:</span>
      </div>
      
      <Select value={selectedNovelty} onValueChange={onNoveltyChange}>
        <SelectTrigger className="w-64 bg-white/5 border-white/10 text-white">
          <SelectValue placeholder="Todas las novedades" />
        </SelectTrigger>
        <SelectContent className="bg-black/90 border-white/10">
          <SelectItem value="all" className="text-white hover:bg-yellow-500/20">
            Todas las novedades
          </SelectItem>
          {novelties.map((novelty) => (
            <SelectItem key={novelty.id} value={novelty.name} className="text-white hover:bg-yellow-500/20">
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
          className="border-red-500/50 text-red-400 hover:bg-red-500/10 hover:border-red-400"
        >
          <X className="w-4 h-4 mr-1" />
          Limpiar
        </Button>
      )}
    </div>
  )
} 