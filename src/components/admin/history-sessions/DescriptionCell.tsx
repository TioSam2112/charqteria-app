"use client"

import { useState } from "react"
import { Eye, EyeOff } from "lucide-react"

interface DescriptionCellProps {
  text: string
  maxLength?: number
}

export const DescriptionCell = ({ text, maxLength = 100 }: DescriptionCellProps) => {
  const [isExpanded, setIsExpanded] = useState(false)

  if (!text) return <span className="text-neutral-500">-</span>

  const shouldTruncate = text.length > maxLength
  const displayText = shouldTruncate && !isExpanded ? text.substring(0, maxLength) + "..." : text

  return (
    <div className="description-cell">
      <div className="text-xs sm:text-sm break-words leading-tight text-white whitespace-pre-wrap">{displayText}</div>
      {shouldTruncate && (
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="description-toggle flex items-center gap-1 mt-1 text-xs"
          title={isExpanded ? "Ver menos" : "Ver más"}
        >
          {isExpanded ? (
            <>
              <EyeOff className="w-3 h-3" />
              <span className="hidden sm:inline">Ver menos</span>
              <span className="sm:hidden">Menos</span>
            </>
          ) : (
            <>
              <Eye className="w-3 h-3" />
              <span className="hidden sm:inline">Ver más</span>
              <span className="sm:hidden">Más</span>
            </>
          )}
        </button>
      )}
    </div>
  )
}
