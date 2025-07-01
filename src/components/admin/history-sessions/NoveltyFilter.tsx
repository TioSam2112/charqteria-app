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
import { useRef, useEffect, useState } from "react"

interface NoveltyFilterProps {
  novelties: Novelty[]
  selectedNovelty: string[]
  onNoveltyChange: (novelty: string[]) => void
  onClearFilter: () => void
}

export const NoveltyFilter = ({ novelties, selectedNovelty, onNoveltyChange, onClearFilter }: NoveltyFilterProps) => {
  const [open, setOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const handleCheckboxChange = (noveltyName: string) => {
    if (selectedNovelty.includes(noveltyName)) {
      onNoveltyChange(selectedNovelty.filter((n) => n !== noveltyName))
    } else {
      onNoveltyChange([...selectedNovelty, noveltyName])
    }
  }
  const allSelected = selectedNovelty.length === 0 || selectedNovelty.length === novelties.length
  return (
    <div className="responsive-filter-container mb-4 sm:mb-6">
      <div className="flex items-center gap-2">
        <Filter className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-500" />
        <span className="text-white font-medium text-sm sm:text-base">
          <span className="hidden sm:inline">Filtrar por novedad:</span>
          <span className="sm:hidden">Filtrar:</span>
        </span>
      </div>
      <div className="relative" ref={dropdownRef}>
        <button
          type="button"
          className="filter-select bg-white/5 border border-white/20 text-white text-sm sm:text-base flex items-center px-3 py-2 rounded-md min-w-[180px] shadow-md hover:bg-white/10 transition"
          onClick={() => setOpen((v) => !v)}
        >
          {allSelected ? 'Todas las novedades' : selectedNovelty.join(', ')}
        </button>
        {open && (
          <div className="absolute left-0 mt-2 z-20 bg-neutral-900 border border-yellow-500/30 rounded-xl shadow-2xl min-w-[220px] h-[16rem] overflow-y-auto p-2 animate-fade-in">
            <div className="flex flex-col gap-1">
              {novelties.map((novelty) => (
                <label key={novelty.id} className="flex items-center gap-2 py-2 px-2 hover:bg-yellow-500/10 rounded cursor-pointer text-white text-sm transition">
                  <input
                    type="checkbox"
                    checked={selectedNovelty.includes(novelty.name)}
                    onChange={() => handleCheckboxChange(novelty.name)}
                    className="accent-yellow-500 w-4 h-4 rounded focus:ring-2 focus:ring-yellow-400"
                  />
                  <span className="truncate">{novelty.name}</span>
                </label>
              ))}
            </div>
            <div className="flex justify-end items-center pt-2 border-t border-white/10 mt-2">
              <button
                type="button"
                onClick={onClearFilter}
                disabled={selectedNovelty.length === 0}
                className={`text-xs px-2 py-1 rounded transition
                  ${selectedNovelty.length === 0 ? 'text-neutral-500 opacity-60 cursor-not-allowed' : 'text-red-400 hover:underline hover:text-red-500'}`}
              >
                Limpiar filtros
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
