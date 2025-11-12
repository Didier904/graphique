import { Chart } from "react-google-charts";


// je déclare ma fonction (LineChart) pour un Graphique Linéaire
function BarExemple() {
  const data = [
    ["Année", "Ventes", "Dépenses"],
    ["2019", 1000, 400],
    ["2020", 1170, 460],
    ["2021", 660, 1120],
    ["2022", 1030, 540],
  ];

  // la fonction "options" pour la personnalisation du titre et couleurs
  const options = {
    chart: {
      title: "Performance de l'entreprise",
      subtitle: "Ventes et dépenses (en milliers de €)",
    },
    bars: "vertical",
    colors: ["#4e79a7", "#f28e2b"],
  };

  return (
    // Chartype="Bar" pour le type graphique
    <Chart
      chartType="Bar"
      width={"100%"}
      height={"400px"}
      data={data}
      options={options}
    />
  );
}

export default BarExemple;