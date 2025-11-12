import { Chart } from "react-google-charts";

// je déclare une fonction (BubbleChart) pour un Graphique à Bulles
function BubbleExemple() {
  const data = [
    ["ID", "Espérance de vie", "Fertilité", "Région", "Population"],
    ["France", 82, 2.0, "Europe", 67],
    ["Chine", 76, 1.8, "Asie", 1400],
    ["Nigeria", 55, 5.4, "Afrique", 200],
    ["Sénégal", 37, 1.2, "Afrique de l'Ouest", 180],
    ["Brésil", 74, 2.2, "Amérique du Sud", 210],
  ];

  // déclarons nos options 
  const options = {
    title: "Espérance de vie et taux de fertilité par pays",
    hAxis: { title: "Espérance de vie" },
    vAxis: { title: "Fertilité" },
    bubble: { textStyle: { fontSize: 11 } },
  };

  return (
    <Chart
    // "BubbleChart" génère une le diagramme en forme de bulles
      chartType="BubbleChart"
      data={data}
      options={options}
      width="100%"
      height="400px"
    />
  );
}

export default BubbleExemple;
