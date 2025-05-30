import { useCallback } from "react";
import { register, updateUserData, deleteUserAccount, getUserById } from "@/lib/repositories/auth-register";

const useRegister = () => {
  const registerUser = useCallback(
    async (name: string, email: string, password: string, rol: string) => {
      try {
        const userCredential = await register(name, email, password, rol);
        return userCredential;
      } catch (error) {
        console.error("Error durante el registro:", error);
        throw error;
      }
    },
    []
  );

  const updateUser = useCallback(
    async (uid: string, username: string, password: string, rol: string) => {
      try {
        await updateUserData(uid, username, password, rol);
      } catch (error) {
        console.error("Error durante la actualización:", error);
        throw error;
      }
    },
    []
  );

  const deleteUser = useCallback(async (uid: string) => {
    try {
      await deleteUserAccount(uid);
    } catch (error) {
      console.error("Error durante la eliminación:", error);
      throw error;
    }
  }, []);

  const getUser = useCallback(async (uid: string) => {
    try {
      return await getUserById(uid);
    } catch (error) {
      console.error("Error al obtener usuario:", error);
      throw error;
    }
  }, []);

  return { registerUser, updateUser, deleteUser, getUser };
};

export default useRegister;
