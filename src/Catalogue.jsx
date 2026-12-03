import React from "react";
import { useEffect, useState } from "react";
import CarteMateriel from "./CarteMateriel";

export default function Catalogue() {
  const [materiels, setMateriels] = useState([]);
  const [search, setSearch] = useState("");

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
      <input
        type="text"
        placeholder="Rechercher par nom"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      {materiels.map((materiel) => (
        <CarteMateriel key={materiel.id} materiel={materiel} />
      ))}
    </div>
  );
}
