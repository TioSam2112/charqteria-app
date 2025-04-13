import { useCallback } from "react";
import { auth } from "@/config/firebase.config";
import { signInWithEmailAndPassword } from "firebase/auth";
import { getFirestore, doc, getDoc } from "firebase/firestore";

const useLogin = () => {
  const authenticateAndFetchUserRole = useCallback(
    async (username: string, password: string) => {
      try {
        const userCredential = await signInWithEmailAndPassword(
          auth,
          username,
          password
        );
        const userId = userCredential.user.uid; // Obtener el UID del usuario
        const db = getFirestore();
        const userDoc = await getDoc(doc(db, "users", userId)); // Consultar el documento del usuario en Firestore

        if (userDoc.exists()) {
          // Si el documento existe, devolver el rol
          const userData = userDoc.data();
          return { user: userCredential.user, rol: userData.rol }; // Devuelve el usuario y su rol
        } else {
          throw new Error("El usuario no está registrado.");
        }
      } catch (error) {
        console.error("Error de autenticación o búsqueda:", error);
        throw error; // Lanza el error para manejarlo en el componente
      }
    },
    []
  );

  return { authenticateAndFetchUserRole };
};

export default useLogin;