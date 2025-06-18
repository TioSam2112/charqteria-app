import { db } from "@/config/firebase.config";
import { Population } from "@/types/globals";
import { collection, addDoc, deleteDoc, doc, updateDoc, getDoc } from "firebase/firestore";

const usePopulations = () => {
  const createPopulation = async (populationData: Omit<Population, "id">) => {
    try {
      const docRef = await addDoc(collection(db, "populations"), populationData);
      return docRef.id;
    } catch (error: unknown) {
      if (error instanceof Error) {
        throw new Error("Error al crear la población: " + error.message);
      }
      throw new Error("Error desconocido al crear la población");
    }
  };

  const deletePopulation = async (id: string) => {
    try {
      await deleteDoc(doc(db, "populations", id));
    } catch (error: unknown) {
      if (error instanceof Error) {
        throw new Error("Error al eliminar la población: " + error.message);
      }
      throw new Error("Error desconocido al eliminar la población");
    }
  }
  const updatePopulation = async (id: string, data: Partial<Population>) => {
    try {
      await updateDoc(doc(db, "populations", id), data);
    } catch (error: unknown) {
      if (error instanceof Error) {
        throw new Error("Error al actualizar la población: " + error.message);
      }
      throw new Error("Error desconocido al actualizar la población");
    }
  }
  const getPopulation = async (id: string): Promise<Population> => {
    if (!id) {
      throw new Error("ID de población no proporcionado");
    }

    try {
      const populationDoc = await getDoc(doc(db, "populations", id));

      if (!populationDoc.exists()) {
        throw new Error("Población no encontrada");
      }

      const data = populationDoc.data();

      // Validar que los datos necesarios existen
      if (!data) {
        throw new Error("Datos de la población no encontrados");
      }

      // Crear objeto Population con validación de campos
      const population: Population = {
        id: populationDoc.id,
        name: data.name || "",
        description: data.description || "",
      };

      return population;
    } catch (error: unknown) {
      if (error instanceof Error) {
        throw new Error("Error al obtener la población: " + error.message);
      }
      throw new Error("Error desconocido al obtener la población");
    }
  };
  return { createPopulation, deletePopulation, updatePopulation, getPopulation };
}

export default usePopulations;