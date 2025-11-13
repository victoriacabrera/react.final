export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap" style={{ textAlign: "center", padding: "20px" }}>
        <p style={{ color: "#bbb" }}>
          © {new Date().getFullYear()} The Luxury Garage – Todos los derechos
          reservados
        </p>
      </div>
    </footer>
  );
}
