function PumpCard({ status }) {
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
      <h3>🚜 Pump Status</h3>

      <h1
        style={{
          color: status === "ON" ? "#22C55E" : "#EF4444",
        }}
      >
        {status}
      </h1>
    </div>
  );
}

export default PumpCard;