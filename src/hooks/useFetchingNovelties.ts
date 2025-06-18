import { useEffect, useState } from "react";
import { Novelty } from "@/types/globals";
import { collection, getDocs } from "firebase/firestore";
import { db } from "@/config/firebase.config";

const useFetchingNovelties = () => {
  const [novelties, setNovelties] = useState<Novelty[]>([]);
  const [error, setError] = useState<string>("");

  const fetchNovelties = async () => {
    try {
      const noveltiesSnapshot = await getDocs(collection(db, "novelties"));
      const noveltiesData = noveltiesSnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Novelty[];
      setNovelties(noveltiesData);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError("Error cargando novedades: " + err.message);
      } else {
        setError("Error desconocido al cargar novedades");
      }
    }
  };

  useEffect(() => {
    fetchNovelties();
  }, []);

  return { novelties, error, setNovelties };
}

export default useFetchingNovelties; 