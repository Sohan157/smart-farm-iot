function SensorCard({ title, value, icon, color }) {
  return (
    <div
      style={{
        background: "#fff",
        padding: "20px",
        borderRadius: "16px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        textAlign: "center",
      }}
    >
      <h3>
        {icon} {title}
      </h3>

      <h1 style={{ color }}>{value}</h1>
    </div>
  );
}

export default SensorCard;