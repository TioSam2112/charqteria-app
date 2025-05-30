import { Button } from "@/components/helpers/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/helpers/components/ui/table";
import { Vehicle } from "@/types/globals";

interface VehicleTableProps {
  vehicles: Vehicle[];
  onEdit: (vehicleId: string) => void;
  onDelete: (vehicleId: string) => void;
}

export const VehicleTable = ({ vehicles, onEdit, onDelete }: VehicleTableProps) => {
  return (
    <div className="border rounded-lg">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="text-center">ID</TableHead>
            <TableHead className="text-center">Placa</TableHead>
            <TableHead className="text-center">Marca</TableHead>
            <TableHead className="text-center">Modelo</TableHead>
            <TableHead className="text-center">Año</TableHead>
            <TableHead className="text-center">Estado</TableHead>
            <TableHead className="text-center">Acciones</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {vehicles.map((vehicle) => (
            <TableRow key={vehicle.id}>
              <TableCell className="text-center">{vehicle.id}</TableCell>
              <TableCell className="text-center">{vehicle.plate}</TableCell>
              <TableCell className="text-center">{vehicle.brand}</TableCell>
              <TableCell className="text-center">{vehicle.model}</TableCell>
              <TableCell className="text-center">{vehicle.year}</TableCell>
              <TableCell className="text-center">{vehicle.status}</TableCell>
              <TableCell className="text-center">
                <Button
                  variant="outline"
                  size="sm"
                  className="mr-2 cursor-pointer"
                  onClick={() => onEdit(vehicle.id)}
                >
                  Editar
                </Button>
                <Button
                  variant="destructive"
                  size="sm"
                  className="cursor-pointer"
                  onClick={() => onDelete(vehicle.id)}
                >
                  Eliminar
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};
