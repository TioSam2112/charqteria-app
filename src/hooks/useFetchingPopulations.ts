import { useEffect, useState } from "react";
import { Population } from "@/types/globals";
import { collection, getDocs } from "firebase/firestore";
import { db } from "@/config/firebase.config";

const useFetchingPopulations = () => {
  const [populations, setPopulations] = useState<Population[]>([]);
  const [error, setError] = useState<string>("");

  const fetchPopulations = async () => {
    try {
      const populationsSnapshot = await getDocs(collection(db, "populations"));
      const populationsData = populationsSnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Population[];
      setPopulations(populationsData);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError("Error cargando poblaciones: " + err.message);
      } else {
        setError("Error desconocido al cargar poblaciones");
      }
    }
  };

  useEffect(() => {
    fetchPopulations();
  }, []);

  return { populations, error, setPopulations };
}

export default useFetchingPopulations;