"use client"

import type React from "react"

import { useRef, useState } from "react"
import { Button } from "@/components/helpers/components/ui/button"
import { PenLine, CheckCircle, XCircle, User } from "lucide-react"

interface SignaturePadProps {
  onSign: (signature: string) => void
  onCancel: () => void
  adminName: string
}

export const SignaturePad = ({ onSign, onCancel, adminName }: SignaturePadProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [isDrawing, setIsDrawing] = useState(false)
  const [hasSignature, setHasSignature] = useState(false)

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    setIsDrawing(true)
    const rect = canvas.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    ctx.beginPath()
    ctx.moveTo(x, y)
    ctx.strokeStyle = "#ffffff"
    ctx.lineWidth = 2
    ctx.lineCap = "round"
  }

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return

    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const rect = canvas.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    ctx.lineTo(x, y)
    ctx.stroke()
    setHasSignature(true)
  }

  const stopDrawing = () => {
    setIsDrawing(false)
  }

  const handleSign = () => {
    const canvas = canvasRef.current
    if (!canvas || !hasSignature) return

    const signature = canvas.toDataURL("image/png")
    onSign(signature)
  }

  const clearSignature = () => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    ctx.clearRect(0, 0, canvas.width, canvas.height)
    setHasSignature(false)
  }

  return (
    <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-8 shadow-2xl">
      <div className="flex items-center gap-3 mb-6">
        <PenLine className="w-6 h-6 text-yellow-500" />
        <h3 className="text-2xl font-bold text-white">Firma Digital</h3>
      </div>

      <div className="bg-white/5 rounded-xl p-4 mb-6 border border-white/10">
        <div className="flex items-center gap-2">
          <User className="w-4 h-4 text-yellow-500" />
          <p className="text-neutral-400">Administrador:</p>
          <p className="text-white font-medium">{adminName}</p>
        </div>
      </div>

      <div className="relative mb-6">
        <canvas
          ref={canvasRef}
          width={400}
          height={200}
          className="w-full h-[200px] bg-black/30 rounded-xl border-2 border-dashed border-white/20 cursor-crosshair transition-all duration-300 hover:border-yellow-500/50"
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseLeave={stopDrawing}
        />
        {!hasSignature && (
          <div className="absolute inset-0 flex items-center justify-center text-neutral-400 pointer-events-none">
            <div className="text-center">
              <PenLine className="w-8 h-8 mx-auto mb-2 text-yellow-500/50" />
              <p>Dibuja tu firma aquí</p>
            </div>
          </div>
        )}
      </div>

      <div className="flex gap-4">
        <Button
          variant="outline"
          className="flex-1 border-white/20 text-white hover:bg-white/10 transition-all duration-300"
          onClick={clearSignature}
          disabled={!hasSignature}
        >
          <XCircle className="w-4 h-4 mr-2" />
          Limpiar
        </Button>
        <Button
          className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-black font-bold transition-all duration-300 shadow-lg hover:shadow-yellow-500/25"
          onClick={handleSign}
          disabled={!hasSignature}
        >
          <CheckCircle className="w-4 h-4 mr-2" />
          Firmar
        </Button>
      </div>
    </div>
  )
}
