"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/helpers/components/ui/button";
import { VehicleTable } from "@/components/admin/vehicles/VehicleTable";
import { DeleteVehicleDialog } from "@/components/admin/vehicles/DeleteVehicleDialog";
import useVehicle from "@/hooks/useVehicle";
import useFetchingVehicles from "@/hooks/useFetchingVehicles";
import Link from "next/link";

const VehiclePage = () => {
  const router = useRouter();
  const { vehicles, error, setVehicles } = useFetchingVehicles();
  const [vehicleToDelete, setVehicleToDelete] = useState<string | null>(null);
  const { deleteVehicle } = useVehicle();

  const handleEdit = (vehicleId: string) => {
    router.push(`/admin/vehicles/${vehicleId}/edit`);
  };

  const handleDelete = (vehicleId: string) => {
    setVehicleToDelete(vehicleId);
  };

  const handleDeleteConfirm = async (confirmed: boolean) => {
    if (confirmed && vehicleToDelete) {
      try {
        await deleteVehicle(vehicleToDelete);
        setVehicleToDelete(null);
        setVehicles((prev) => prev.filter(v => v.id !== vehicleToDelete));
      } catch (error: any) {
        console.error("Error deleting vehicle:", error);
      }
    } else {
      setVehicleToDelete(null);
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Gestión de Vehículos</h1>
        <Button className="cursor-pointer">
          <Link href="/admin/vehicles/new">Crear nuevo vehículo</Link>
        </Button>
      </div>
      
      {vehicles.length === 0 ? (
        <div className="text-center py-10">
          <p className="text-gray-500">No hay vehículos registrados</p>
        </div>
      ) : (
        <VehicleTable
          vehicles={vehicles}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      )}
      
      {error && (
        <div className="fixed bottom-4 right-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          {error}
        </div>
      )}

      <DeleteVehicleDialog
        isOpen={!!vehicleToDelete}
        onClose={() => setVehicleToDelete(null)}
        onConfirm={handleDeleteConfirm}
      />
    </div>
  );
};

export default VehiclePage;