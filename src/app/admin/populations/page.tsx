"use client";

import React, { useState } from "react";
import Link from "next/link";
import { PopulationsTable } from "@/components/admin/populations/PopulationsTable";
import { DeletePopulationDialog } from "@/components/admin/populations/DeletePopulationDialog";
import { useRouter } from "next/navigation";
import { Button } from "@/components/helpers/components/ui/button";
import useFetchingPopulations from "@/hooks/useFetchingPopulations";
import usePopulations from "@/hooks/usePopulations";

const PopulationsPage = () => {
  const router = useRouter();
  const [populationToDelete, setPopulationToDelete] = useState<string | null>(null);
  const { populations, setPopulations, error } = useFetchingPopulations();
  const { deletePopulation } = usePopulations();

  const handleEdit = (populationId: string) => {
    router.push(`/admin/populations/${populationId}/edit`);
  };

  const handleDelete = (populationId: string) => {
    setPopulationToDelete(populationId);
  };

  const handleDeleteConfirm = async (confirmed: boolean) => {
    if (confirmed && populationToDelete) {
      try {
        await deletePopulation(populationToDelete);
        setPopulationToDelete(null);
        setPopulations((prev) => prev.filter(p => p.id !== populationToDelete));
      } catch (error: any) {
        console.error("Error deleting population:", error);
      }
    } else {
      setPopulationToDelete(null);
    }
  }

  return (
    <>
      <header className="p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Gestión de Poblaciones</h1>
          <Button className="cursor-pointer">
            <Link href="/admin/populations/new">Crear nueva población</Link>
          </Button>
        </div>
      </header>

      {populations.length === 0 ? (
        <div className="text-center py-10">
          <p className="text-gray-500">No hay poblaciones registradas</p>
        </div>
      ) : (
        <PopulationsTable
          populations={populations}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      )}

      {error && (
        <div className="fixed bottom-4 right-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          {error}
        </div>
      )}

      <DeletePopulationDialog
        isOpen={!!populationToDelete}
        onClose={() => setPopulationToDelete(null)}
        onConfirm={handleDeleteConfirm}
      />
    </>
  );
};

export default PopulationsPage;
