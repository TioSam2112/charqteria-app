import { db } from "@/config/firebase.config";
import { Session } from "@/types/globals";
import { collection, addDoc, deleteDoc, doc, updateDoc, getDoc } from "firebase/firestore";

const useCreateSession = () => {
  const createSession = async (sessionData: Omit<Session, "id">) => {
    try {
      const docRef = await addDoc(collection(db, "sessions"), sessionData);
      return docRef.id;
    } catch (error: any) {
      throw new Error("Error al crear la sesión: " + error.message);
    }
  }

  return {
    createSession,
  }
}

export default useCreateSession;