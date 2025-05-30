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
        // Obtener el token desde Firebase Authentication
        const token = await userCredential.user.getIdToken();
        const userId = userCredential.user.uid;
        const db = getFirestore();
        const userDoc = await getDoc(doc(db, "users", userId));
        if (userDoc.exists()) {
          const userData = userDoc.data();
          return { user: userCredential.user, rol: userData.rol, token };
        } else {
          throw new Error("El usuario no está registrado.");
        }
      } catch (error) {
        console.error("Error de autenticación o búsqueda:", error);
        throw error;
      }
    },
    []
  );

  return { authenticateAndFetchUserRole };
};

export default useLogin;