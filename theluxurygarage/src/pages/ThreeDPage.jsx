import { useParams } from "react-router-dom";
import { AUTOS } from "../data/autos";

export default function ThreeDPage() {
  const { id } = useParams();
  const auto = AUTOS.find((a) => a.id === id);

  return (
    <div style={{ paddingTop: "120px", textAlign: "center" }}>
      <h1>
        {auto.marca} {auto.modelo}
      </h1>

      <header className="contacto-header">
        <div className="left">
          <img
            src="/assets/bmw/imagenes/logo.png"
            alt="Logo The Luxury Garage"
          />
        </div>
        <a href="/">Volver al inicio</a>
      </header>
      {auto.video ? (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            marginTop: "30px",
          }}
        >
          <iframe
            width="800"
            height="450"
            src={auto.video}
            title={`Video ${auto.modelo}`}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
      ) : (
        <p>No hay video disponible para este modelo.</p>
      )}
    </div>
  );
}
