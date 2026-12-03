import React from "react";
import { useEffect, useState } from "react";
import CarteMateriel from "./CarteMateriel";

export default function Catalogue() {
  const [materiels, setMateriels] = useState([]);

  useEffect(() => {
    async function fetchMateriels() {
      try {
        const response = await fetch("/materiels.json");

        if (!response.ok) {
          throw new Error("Erreur lors fetch les donnees");
        }

        const data = await response.json();

        setMateriels(data);
        console.log(data);
      } catch (error) {
        console.error(error);
      }
    }

    fetchMateriels();
  }, []);

  return (
    <div>
      {materiels.map((materiel) => (
        <CarteMateriel key={materiel.id} materiel={materiel} />
      ))}
    </div>
  );
}
