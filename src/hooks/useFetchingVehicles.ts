import { useState, useEffect } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "@/config/firebase.config";
import { Vehicle } from "@/types/globals";

// Hook para obtener los vehículos desde Firestore
const useFetchingVehicles = () => {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [error, setError] = useState("");

  const fetchVehicles = async () => {
    try {
      const vehiclesSnapshot = await getDocs(collection(db, "vehicles"));
      const vehiclesData = vehiclesSnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Vehicle[];
      setVehicles(vehiclesData);
    } catch (err: any) {
      setError("Error cargando vehículos: " + err.message);
    }
  };

  useEffect(() => {
    fetchVehicles();
  }, []);

  return { vehicles, error, setVehicles };
};

export default useFetchingVehicles;