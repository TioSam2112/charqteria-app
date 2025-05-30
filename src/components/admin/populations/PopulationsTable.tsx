import React from "react";
import { Population } from "@/types/globals";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/helpers/components/ui/table";
import { Button } from "@/components/helpers/components/ui/button";

interface PopulationProps {
  populations: Population[];
  onEdit: (populationId: string) => void;
  onDelete: (populationId: string) => void;
}

const PopulationsTable = ({ populations, onEdit, onDelete }: PopulationProps) => {
  return (
    <>
      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="text-center">ID</TableHead>
              <TableHead className="text-center">Nombre</TableHead>
              <TableHead className="text-center">Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {populations.map((population) => (
              <TableRow key={population.id}>
                <TableCell className="text-center">{population.id}</TableCell>
                <TableCell className="text-center">{population.name}</TableCell>
                <TableCell className="text-center">
                  <Button
                    variant="outline"
                    size="sm"
                    className="mr-2 cursor-pointer"
                    onClick={() => onEdit(population.id)}
                  >
                    Editar
                  </Button>
                  <Button
                    variant="destructive"
                    size="sm"
                    className="cursor-pointer"
                    onClick={() => onDelete(population.id)}
                  >
                    Eliminar
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
            
        </Table>
      </div>
    </>
  );
}

export { PopulationsTable };