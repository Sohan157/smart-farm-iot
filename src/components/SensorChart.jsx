import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

export default function SensorChart() {
  const data = {
    labels: ["10:00", "11:00", "12:00", "13:00", "14:00"],
    datasets: [
      {
        label: "Soil Moisture",
        data: [1400, 1350, 1280, 1200, 1150],
        borderColor: "#22C55E",
        backgroundColor: "#22C55E",
      },
    ],
  };

  return (
    <div
      style={{
        background: "white",
        padding: "20px",
        borderRadius: "16px",
        marginTop: "30px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
      }}
    >
      <h2>📈 Soil Moisture Trend</h2>
      <Line data={data} />
    </div>
  );
}