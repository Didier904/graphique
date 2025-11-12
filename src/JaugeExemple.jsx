import React, { useState, useEffect } from "react";
import { Chart } from "react-google-charts";

// Fonction pour générer des données aléatoires
export function getData() {
  return [
    ["Label", "Value"],
    ["Memory", Math.floor(Math.random() * 100)],
    ["CPU", Math.floor(Math.random() * 100)],
    ["Network", Math.floor(Math.random() * 100)],
  ];
}

// Options du graphique
export const options = {
  width: 400,
  height: 120,
  redFrom: 90,
  redTo: 100,
  yellowFrom: 75,
  yellowTo: 90,
  minorTicks: 5,
};

// composant principal exporté par défaut
export default function JaugeExemple() {
  const [data, setData] = useState(getData);

  useEffect(() => {
    const id = setInterval(() => {
      setData(getData());
    }, 3000);
    return () => clearInterval(id);
  }, []);

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Diagramme à jauge</h2>
      <Chart
        chartType="Gauge"
        width="100%"
        height="300px"
        data={data}
        options={options}
      />
    </div>
  );
}
