import React from "react";
import { Chart } from "react-google-charts";

// Données du graphique
export const data = [
  ["Années", "Ventes", "Dépenses"],
  ["2021", 2700, 420],
  ["2022", 1970, 460],
  ["2023", 600, 2005],
  ["2024", 1030, 875],
];

// Options du graphique
export const options = {
  title: "Performance de l'entreprise",
  curveType: "function",
  legend: { position: "bottom" },
};

// composant exporté
export function LineaireExemple() {
  return (
    <div style={{ textAlign: "center" }}>
      <h2>Diagramme linéaire</h2>
      <Chart
        chartType="LineChart"
        width="100%"
        height="400px"
        data={data}
        options={options}
        legendToggle
      />
    </div>
  );
}
