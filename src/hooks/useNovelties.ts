import { db } from "@/config/firebase.config";
import { Novelty } from "@/types/globals";
import { collection, addDoc, deleteDoc, doc, updateDoc, getDoc } from "firebase/firestore";

const useNovelties = () => {
  const createNovelty = async (noveltyData: Omit<Novelty, "id">) => {
    try {
      const docRef = await addDoc(collection(db, "novelties"), noveltyData);
      return docRef.id;
    } catch (error: any) {
      throw new Error("Error al crear la novedad: " + error.message);
    }
  };

  const deleteNovelty = async (id: string) => {
    try {
      await deleteDoc(doc(db, "novelties", id));
    } catch (error: any) {
      throw new Error("Error al eliminar la novedad: " + error.message);
    }
  }

  const updateNovelty = async (id: string, data: Partial<Novelty>) => {
    try {
      await updateDoc(doc(db, "novelties", id), data);
    } catch (error: any) {
      throw new Error("Error al actualizar la novedad: " + error.message);
    }
  }

  const getNovelty = async (id: string): Promise<Novelty> => {
    if (!id) {
      throw new Error("ID de novedad no proporcionado");
    }

    try {
      const noveltyDoc = await getDoc(doc(db, "novelties", id));

      if (!noveltyDoc.exists()) {
        throw new Error("Novedad no encontrada");
      }

      const data = noveltyDoc.data();

      if (!data) {
        throw new Error("Datos de la novedad no encontrados");
      }

      const novelty: Novelty = {
        id: noveltyDoc.id,
        name: data.name || "",
        type: data.type || "",
      };

      return novelty;
    } catch (error: any) {
      throw new Error("Error al obtener la novedad: " + error.message);
    }
  };

  return { createNovelty, deleteNovelty, updateNovelty, getNovelty };
}

export default useNovelties; 