import SensorCard from "../components/SensorCard";
import PumpCard from "../components/PumpCard";
import AlertPanel from "../components/AlertPanel";
import Navbar from "../components/Navbar";
import SensorChart from "../components/SensorChart";

import { useState, useEffect } from "react";
import { getSensorData } from "../services/api";

export default function Dashboard() {
  const [sensorData, setSensorData] = useState({
    temperature: 0,
    humidity: 0,
    soilMoisture: 0,
    light: 0,
    waterLevel: 0,
    pump: "OFF",
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getSensorData();
        setSensorData(data);
      } catch (error) {
        console.error("Error fetching sensor data:", error);
      }
    };

    fetchData();

    const interval = setInterval(fetchData, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      style={{
        width: "100%",
        minHeight: "100vh",
        background: "#F1F5F9",
        color: "#1E293B",
        padding: "30px",
      }}
    >
      <Navbar />

      <h1>🌱 Smart Agri Dashboard</h1>

      <p style={{ color: "#475569", marginBottom: "20px" }}>
        Real-Time Smart Agriculture Monitoring System
      </p>

      <div
        style={{
          background: "#22C55E",
          color: "white",
          padding: "10px",
          borderRadius: "10px",
          marginBottom: "20px",
          fontWeight: "bold",
        }}
      >
        🟢 System Online
      </div>

      <AlertPanel />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "20px",
          marginTop: "20px",
        }}
      >
        <SensorCard
          title="Temperature"
          value={`${sensorData.temperature}°C`}
          icon="🌡️"
          color="#2563EB"
        />

        <SensorCard
          title="Humidity"
          value={`${sensorData.humidity}%`}
          icon="💧"
          color="#06B6D4"
        />

        <SensorCard
          title="Soil Moisture"
          value={sensorData.soilMoisture}
          icon="🌱"
          color="#22C55E"
        />

        <SensorCard
          title="Light Intensity"
          value={sensorData.light}
          icon="☀️"
          color="#F59E0B"
        />

        <SensorCard
          title="Water Level"
          value={`${sensorData.waterLevel}%`}
          icon="🚰"
          color="#0EA5E9"
        />

        <PumpCard status={sensorData.pump} />
      </div>

      <SensorChart />
    </div>
  );
}