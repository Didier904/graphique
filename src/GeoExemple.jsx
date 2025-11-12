import { Chart } from 'react-google-charts';

// je déclare la fonction (GeoChart) pour un graphique Géographique
function GeoExemple() {
    // données
    const data = [
      ["Pays", "Poularité mondiale"],
      ["USA", 20000],
      ["Allemagne", 800],
      ["Canada", 700],
      ["France", 600],
      ["Brésil", 400],
      ["Sénégal", 180],
    ];

    // déclarons nos options
    const options = {
     
      // gradient de couleur selon les valeurs
      colorAxis: { colors: ["#aec7e8", "#1f77b4"] },
    };

    // "GeoChart" gènére la carte du monde
    return (
      <Chart
        chartType="GeoChart"
        data={data}
        options={options}
        width="100%"
        height={window.innerWidth < 600 ? "300px" : "400px"}
        loader={<div>Chargement de la carte...</div>}
      />
    );
}

export default GeoExemple;
