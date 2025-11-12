import { Chart } from "react-google-charts";

// je déclare la fonction ( PieChart ) pour un diagramme Ciruclaire
function PieExemple() {
     // données
    const data = [
      ["Tâche", "Heure par jour"],
      ["Travail", 8],
      ["Pause", 1],
      ["Études", 3],
      ["Musculation", 2],
      ["Détente", 3],
    ];

    // déclarons nos options
    const options = {
      title: "Quotidien de ma journée",
      // un effet 3D
      is3D: true,
      // colore chaque part
      slices: {
        0: { color: "#3366CC" },
        1: { color: "#DC3912" },
        2: { color: "#FF9900" },
        3: { color: "#109618" },
        4: { color: "#990099" },
      },
    };


    return (
      <Chart
        chartType="PieChart"
        data={data}
        options={options}
        width={"100%"}
        height={"400px"}
      />
    );
}

export default PieExemple;