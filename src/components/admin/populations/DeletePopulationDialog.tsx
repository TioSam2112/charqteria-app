"use client"

import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/helpers/components/ui/alert-dialog"
import { Button } from "@/components/helpers/components/ui/button"

interface DeletePopulationDialogProps {
  isOpen: boolean
  onClose: () => void
  onConfirm: (confirmed: boolean) => void
}

export const DeletePopulationDialog = ({ isOpen, onClose, onConfirm }: DeletePopulationDialogProps) => {
  return (
    <AlertDialog open={isOpen} onOpenChange={onClose}>
      <AlertDialogContent className="bg-black/90 border-white/20 backdrop-blur-xl">
        <AlertDialogHeader>
          <AlertDialogTitle className="text-white text-xl">¿Estás seguro?</AlertDialogTitle>
          <AlertDialogDescription className="text-neutral-400">
            Esta acción no se puede deshacer. Esto eliminará permanentemente la población y todos sus datos asociados.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <Button
            variant="outline"
            onClick={() => onConfirm(false)}
              className="border-white/20 text-black hover:bg-white/10 hover:text-white transition-all duration-300 cursor-pointer"
          >
            Cancelar
          </Button>
          <Button
            onClick={() => onConfirm(true)}
            className="bg-red-600 hover:bg-red-700 text-white transition-all duration-300 cursor-pointer"
          >
            Eliminar
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
