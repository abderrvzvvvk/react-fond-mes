import React from "react";
export default function CarteMateriel({ materiel }) {
  return (
    <>
      <h2>{materiel.nom}</h2>
      <h4>
        Catégorie : <span>{materiel.categorie}</span>
      </h4>
    </>
  );
}
