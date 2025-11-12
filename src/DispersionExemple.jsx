import { Chart } from "react-google-charts";

export const data = [
    ["Génération", "Progression"],
    [0, 1],
    [3,6],
    [8, 12],
    [14, 18],
    [100, 200],
];

export const options = {
    title: "Progression de la Génération",
    hAxis: { title: "Génération", minValue: 0, maxValue: 6 },
    vAxis: { title: "Progression", minValue: 0, maxValue: 210},
    trendlines: {
        0: {
            type: "exponential",
            color: "red",
        },
    },
};
export function DispersionExemple() {
    return (
        <Chart
          chartType="ScatterChart"
          width="80%"
          height="400px"
          data={data}
          options={options}
        />
      );
}