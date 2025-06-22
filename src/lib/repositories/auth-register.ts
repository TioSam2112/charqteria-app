import { auth, db } from "@/config/firebase.config";
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
  deleteUser,
  updateEmail,
} from "firebase/auth";
import { doc, setDoc, deleteDoc, getDoc } from "firebase/firestore";
import type { User } from "@/types/globals";

const login = async (username: string, password: string) => {
  return await signInWithEmailAndPassword(auth, username, password);
};

const register = async (name: string, email: string, password: string, rol: string) => {
  const userCredential = await createUserWithEmailAndPassword(auth, email, password);
  const uid = userCredential.user.uid;
  
  // Guardar datos adicionales en Firestore
  await setDoc(doc(db, "users", uid), {
    name: name,
    email: email,
    password: password, // Nota: en producción, no deberías guardar la contraseña en texto plano
    rol: rol
  });

  return userCredential;
};

const updateUserData = async (uid: string, username: string, password: string, rol: string) => {
  const user = auth.currentUser;
  if (!user) throw new Error("No hay usuario autenticado");

  // Reautenticar usuario si es necesario para operaciones sensibles
  await signInWithEmailAndPassword(auth, user.email!, password);
  
  // Actualizar email en Firebase Auth si cambió
  if (user.email !== username) {
    await updateEmail(user, username);
  }

  // Actualizar datos en Firestore
  await setDoc(doc(db, "users", uid), {
    user: username,
    password: password,
    rol: rol
  }, { merge: true });
};

const deleteUserAccount = async (uid: string) => {
  const user = auth.currentUser;
  if (!user) throw new Error("No hay usuario autenticado");

  // Eliminar de Firestore
  await deleteDoc(doc(db, "users", uid));
  
  // Eliminar de Firebase Auth
  await deleteUser(user);
};

const getUserById = async (uid: string): Promise<User> => {
  const userDoc = await getDoc(doc(db, "users", uid));
  if (!userDoc.exists()) throw new Error("Usuario no encontrado");
  return { id: userDoc.id, ...userDoc.data() } as User;
};

export { login, register, updateUserData, deleteUserAccount, getUserById };