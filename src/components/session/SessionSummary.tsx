import { useMemo, memo } from "react"
import type { NoveltyOnSession } from "@/types/globals"
import { Calculator, TrendingUp, TrendingDown, DollarSign } from "lucide-react"

interface Props {
  initialAmount: number
  novelties: NoveltyOnSession[]
}

export const SessionSummary = memo(({ initialAmount, novelties }: Props) => {
  const { totalDescuento, totalAdicion, totalExtraRutaEfectivo, totalExtraRutaTransferencia } = useMemo(() => {
    let tDescuento = 0
    let tAdicion = 0
    let tExtraRutaEfectivo = 0
    let tExtraRutaTransferencia = 0

    novelties.forEach((nov) => {
      if (nov.noveltyType === "Descuento en venta") {
        tDescuento += nov.value
      } else if (nov.noveltyType === "Adición a venta") {
        tAdicion += nov.value
      } else if (nov.noveltyType === "Extra ruta efectivo") {
        tExtraRutaEfectivo += nov.value
      } else if (nov.noveltyType === "Extra ruta transferencia") {
        tExtraRutaTransferencia += nov.value
      } else if (nov.noveltyType !== "Registro informativo") {
        // cualquier otro tipo
        tDescuento += nov.value
      }
    })

    return {
      totalDescuento: tDescuento,
      totalAdicion: tAdicion,
      totalExtraRutaEfectivo: tExtraRutaEfectivo,
      totalExtraRutaTransferencia: tExtraRutaTransferencia
    }
  }, [novelties])

  // El saldo es: inicial + adiciones + extra ruta efectivo - descuentos
  const saldoRestante = initialAmount + totalAdicion + totalExtraRutaEfectivo - totalDescuento

  // Formateo de moneda
  const format = (n: number) => "$" + n.toLocaleString("es-CO")

  return (
    <div className="w-full mx-auto mb-8">
      <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6 w-full">
        <div className="flex items-center gap-3 mb-6">
          <Calculator className="w-6 h-6 text-yellow-500" />
          <h3 className="text-xl font-bold text-white">Resumen de Sesión</h3>
        </div>

        <div className="space-y-4">
          <div className="flex justify-between items-center py-2 border-b border-neutral-800">
            <div className="flex items-center gap-2">
              <TrendingDown className="w-4 h-4 text-red-400" />
              <span className="font-medium text-white">Total Novedades:</span>
            </div>
            <span className="font-bold text-red-400">{format(totalDescuento)}</span>
          </div>

          <div className="flex justify-between items-center py-2 border-b border-neutral-800">
            <div className="flex items-center gap-2">
              <DollarSign className="w-4 h-4 text-green-400" />
              <span className="font-medium text-white">Extra Ruta Efectivo:</span>
            </div>
            <span className="font-bold text-green-400">{format(totalExtraRutaEfectivo)}</span>
          </div>

          <div className="flex justify-between items-center py-2">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-blue-400" />
              <span className="font-medium text-white">Extra Ruta Transferencia:</span>
            </div>
            <span className="font-bold text-blue-400">{format(totalExtraRutaTransferencia)}</span>
          </div>

          <div className="border-t border-neutral-700 pt-4 mt-4">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Calculator className="w-5 h-5 text-yellow-500" />
                <span className="font-bold text-white text-lg">Saldo Restante:</span>
              </div>
              <span className="font-bold text-yellow-500 text-xl">{format(saldoRestante)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
})

SessionSummary.displayName = "SessionSummary"
