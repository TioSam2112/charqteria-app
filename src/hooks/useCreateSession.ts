import { db } from "@/config/firebase.config";
import { Session } from "@/types/globals";
import { collection, addDoc, deleteDoc, doc, updateDoc, getDoc } from "firebase/firestore";

const useCreateSession = () => {
  const createSession = async (sessionData: Omit<Session, "id">) => {
    try {
      const docRef = await addDoc(collection(db, "sessions"), sessionData);
      return docRef.id;
    } catch (error: unknown) {
      if (error instanceof Error) {
        throw new Error("Error al crear la sesión: " + error.message);
      }
      throw new Error("Error desconocido al crear la sesión");
    }
  }

  return {
    createSession,
  }
}

export default useCreateSession;