import { useParams, Link, useNavigate } from "react-router-dom";
import { useMemo, useState, useEffect } from "react";
import { AUTOS } from "../data/autos";
import "../styles/autos.css";

export default function AutoPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Ocultar header en esta vista
  useEffect(() => {
    const header = document.querySelector("header");
    if (header) header.style.display = "none";
    return () => {
      if (header) header.style.display = "";
    };
  }, []);

  // Buscar el auto según el ID
  const auto = useMemo(() => AUTOS.find((a) => a.id === id), [id]);
  const [colorSel, setColorSel] = useState(auto?.colores?.[0] || null);

  if (!auto) {
    return (
      <main className="container">
        <p>Auto no encontrado.</p>
      </main>
    );
  }

  // Imagen actual según el color seleccionado
  const imgActual = colorSel?.img || auto.imagenes?.[0] || auto.thumbnail;
  const extraColor = colorSel?.extra || 0;
  const precioTotal = (auto.precio + extraColor).toLocaleString("es-AR");

  return (
    <main className="auto-detail">
      {/* Botón volver al catálogo */}
      <div className="back-top">
        <button className="button-back" onClick={() => navigate("/autos")}>
          ← Volver al catálogo
        </button>
      </div>

      {/* Imagen principal */}
      <div className="car-image">
        <img src={imgActual} alt={`${auto.marca} ${auto.modelo}`} />
      </div>

      {/* Información del auto */}
      <section className="content">
        <h1 className="auto-title">
          {auto.marca} {auto.modelo}
        </h1>
        <p className="auto-desc">
          Este increíble modelo ofrece potencia pura y tecnología de competición
          para quienes buscan el máximo desempeño en carretera.
        </p>

        {/* Selector de color */}
        <div className="color-selector">
          {auto.colores?.map((c) => (
            <div
              key={c.id}
              className={`color-circle ${colorSel?.id === c.id ? "sel" : ""}`}
              style={{ background: c.code }}
              title={c.nombre}
              onClick={() => setColorSel(c)}
            />
          ))}
        </div>

        {/* Especificaciones */}
        <h2 className="specs-title">Especificaciones</h2>
        <div className="specs-grid">
          <div className="spec-card">
            <div className="label">Motor</div>
            <div className="value">3.0L I6 Twin Turbo</div>
          </div>
          <div className="spec-card">
            <div className="label">Potencia</div>
            <div className="value">510 hp</div>
          </div>
          <div className="spec-card">
            <div className="label">0–100 km/h</div>
            <div className="value">3.8 s</div>
          </div>
          <div className="spec-card">
            <div className="label">Velocidad máxima</div>
            <div className="value">250 km/h</div>
          </div>
        </div>

        {/* Precio */}
        <div className="price-card">
          <div className="label">Precio desde</div>
          <div className="value price">USD {precioTotal}</div>
        </div>

        {/* Botones de acción */}
        <div className="action-buttons">
          <Link className="btn-primary" to="/cotizacion">
            Solicitar cotización
          </Link>

          {/* 👉 Este botón lleva a la misma página 3D para todos, cambiando solo el auto */}
          <Link className="btn-outline" to={`/autos/${auto.id}/3d`}>
            Ver modelo 3D
          </Link>
        </div>
      </section>
    </main>
  );
}
