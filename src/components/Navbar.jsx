function Navbar() {
  return (
    <nav
      style={{
        background: "#0F172A",
        color: "white",
        padding: "15px 30px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        borderRadius: "12px",
        marginBottom: "20px",
      }}
    >
      <h2>🌱 Smart Agri</h2>

      <div>
        <span style={{ marginRight: "20px" }}>Dashboard</span>
        <span style={{ marginRight: "20px" }}>Analytics</span>
        <span>Settings</span>
      </div>
    </nav>
  );
}

export default Navbar;