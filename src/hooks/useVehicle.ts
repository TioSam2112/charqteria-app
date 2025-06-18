import { db } from "@/config/firebase.config";
import { Vehicle } from "@/types/globals";
import { collection, addDoc, deleteDoc, doc, updateDoc, getDoc } from "firebase/firestore";

const useVehicle = () => {
  const createVehicle = async (vehicleData: Omit<Vehicle, "id">) => {
    try {
      const docRef = await addDoc(collection(db, "vehicles"), vehicleData);
      return docRef.id;
    } catch (error: unknown) {
      if (error instanceof Error) {
        throw new Error("Error al crear el vehículo: " + error.message);
      }
      throw new Error("Error desconocido al crear el vehículo");
    }
  };

  const deleteVehicle = async (id: string) => {
    try {
      await deleteDoc(doc(db, "vehicles", id));
    } catch (error: unknown) {
      if (error instanceof Error) {
        throw new Error("Error al eliminar el vehículo: " + error.message);
      }
      throw new Error("Error desconocido al eliminar el vehículo");
    }
  };

  const updateVehicle = async (id: string, data: Partial<Vehicle>) => {
    try {
      await updateDoc(doc(db, "vehicles", id), data);
    } catch (error: unknown) {
      if (error instanceof Error) {
        throw new Error("Error al actualizar el vehículo: " + error.message);
      }
      throw new Error("Error desconocido al actualizar el vehículo");
    }
  };

  const getVehicle = async (id: string): Promise<Vehicle> => {
    if (!id) {
      throw new Error("ID de vehículo no proporcionado");
    }

    try {
      const vehicleDoc = await getDoc(doc(db, "vehicles", id));

      if (!vehicleDoc.exists()) {
        throw new Error("Vehículo no encontrado");
      }

      const data = vehicleDoc.data();

      // Validar que los datos necesarios existen
      if (!data) {
        throw new Error("Datos del vehículo no encontrados");
      }

      // Crear objeto Vehicle con validación de campos
      const vehicle: Vehicle = {
        id: vehicleDoc.id,
        plate: data.plate || "",
        brand: data.brand || "",
        model: data.model || "",
        year: data.year || new Date().getFullYear(),
        status: data.status || "inactive",
      };

      return vehicle;
    } catch (error: unknown) {
      if (error instanceof Error && error.message) {
        throw new Error(`Error al obtener el vehículo: ${error.message}`);
      }
      throw new Error("Error desconocido al obtener el vehículo");
    }
  };

  return {
    createVehicle,
    deleteVehicle,
    updateVehicle,
    getVehicle,
  };
};

export default useVehicle;
