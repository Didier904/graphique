import React from "react";
import { Chart } from "react-google-charts";


// je déclare ma fonction (AreaChart) pour un diagramme en zone
function AreaExemple() {
    // données
    const data = [
        ["Année", "Ventes", "Dépenses"],
        ["2021", 1000, 400],
        ["2022", 1275, 460],
        ["2023", 700, 1125],
        ["2024", 1057, 450],
        ["2025", 1570, 975],
    ]

    // déclarons nos options
    const options = {
        title: "Company SunuNdam",
        hAxis: { title: "Année", titleTextStyle: { color: "#333"} },
        vAxis: { minValue: 0},
        chartArea: { width: "70%", height: "70%"},
    };

    return <Chart chartType="AreaChart" data={data} options={options} />;
}

export default AreaExemple;