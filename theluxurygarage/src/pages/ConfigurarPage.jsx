import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import { AUTOS } from "../data/autos";
import "../styles/configurar.css";

export default function ConfigurarPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const opciones = useMemo(
    () => [...AUTOS].sort((a, b) => a.modelo.localeCompare(b.modelo)),
    []
  );

  // 🔹 Por defecto, ningún modelo seleccionado
  const [modeloId, setModeloId] = useState(id || "");
  const autoSel = useMemo(
    () => AUTOS.find((a) => a.id === modeloId),
    [modeloId]
  );

  const [colorSel, setColorSel] = useState(null);
  const [llantaSel, setLlantaSel] = useState(null);

  useEffect(() => {
    setColorSel(autoSel?.colores?.[0] || null);
    setLlantaSel(null);
  }, [modeloId, autoSel]);

  // 🔹 Imagen por defecto si no hay modelo seleccionado
  const imgActual =
    colorSel?.img ||
    (autoSel ? autoSel.colores?.[0]?.img : "/assets/bmw/imagenes/preview.jpg");

  const llantas = [
    {
      id: "standard",
      nombre: "Llantas Standard",
      img: "/assets/bmw/imagenes/llanta_standard.png",
      extra: 0,
    },
    {
      id: "sport",
      nombre: "Llantas Sport",
      img: "/assets/bmw/imagenes/llanta_sport.png",
      extra: 1200,
    },
    {
      id: "luxury",
      nombre: "Llantas Luxury",
      img: "/assets/bmw/imagenes/llanta_luxury.png",
      extra: 2000,
    },
  ];

  const extraColor = colorSel?.extra || 0;
  const extraLlanta = llantaSel?.extra || 0;
  const precioTotal = autoSel
    ? (autoSel.precio + extraColor + extraLlanta).toLocaleString("es-AR")
    : 0;

  return (
    <>
      <header className="config-header">
        <img
          src="/public/assets/bmw/imagenes/logo.png"
          alt="Logo The Luxury Garage"
        />
        <button onClick={() => navigate("/")} className="btn-volver">
          Volver al inicio
        </button>
      </header>

      <main className="config-container" style={{ marginTop: "100px" }}>
        {/* IZQUIERDA: AUTO */}
        <div className="config-preview">
          <img src={imgActual} alt={autoSel?.modelo || "Vista previa"} />
          <h2>Selecciona tu BMW</h2>
        </div>

        {/* DERECHA: PANEL DE CONFIGURACIÓN */}
        <div className="config-panel">
          <h3>Configura tu BMW</h3>

          {/* Modelo */}
          <label>Modelo</label>
          <select
            value={modeloId}
            onChange={(e) => setModeloId(e.target.value)}
          >
            <option value="">Seleccionar modelo</option>
            {opciones.map((a) => (
              <option key={a.id} value={a.id}>
                {a.marca} {a.modelo}
              </option>
            ))}
          </select>

          {/* Color */}
          <label>Color</label>
          <select
            value={colorSel?.id || ""}
            onChange={(e) =>
              setColorSel(
                autoSel?.colores.find((c) => c.id === e.target.value) || null
              )
            }
            disabled={!autoSel} // 🔹 Deshabilitado hasta elegir modelo
          >
            {!autoSel ? (
              <option value="">Selecciona primero un modelo</option>
            ) : (
              autoSel.colores.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.nombre}
                  {c.extra ? ` (+USD ${c.extra.toLocaleString("es-AR")})` : ""}
                </option>
              ))
            )}
          </select>

          {/* Llantas */}
          <label>Llantas</label>
          <div className="llantas-grid">
            {llantas.map((l) => (
              <div
                key={l.id}
                className={`llanta-item ${
                  llantaSel?.id === l.id ? "selected" : ""
                }`}
                onClick={() => setLlantaSel(l)}
              >
                <img src={l.img} alt={l.nombre} />
                <p>
                  {l.nombre}
                  {l.extra ? ` (+USD ${l.extra.toLocaleString("es-AR")})` : ""}
                </p>
              </div>
            ))}
          </div>

          {/* Resumen */}
          <p>
            <strong>Modelo:</strong> {autoSel?.modelo || "-"}
          </p>
          <p>
            <strong>Color:</strong> {colorSel?.nombre || "-"}
          </p>
          <p>
            <strong>Llantas:</strong> {llantaSel?.nombre || "-"}
          </p>
          <div className="precio">USD {autoSel ? precioTotal : "0"}</div>

          <button
            className="btn-confirmar"
            onClick={() =>
              alert(
                autoSel
                  ? `Configuración confirmada:\n\nModelo: ${
                      autoSel.modelo
                    }\nColor: ${colorSel?.nombre || "-"}\nLlantas: ${
                      llantaSel?.nombre || "-"
                    }\nPrecio total: USD ${precioTotal}`
                  : "Por favor, seleccioná un modelo primero."
              )
            }
          >
            Confirmar configuración
          </button>
        </div>
      </main>
    </>
  );
}
