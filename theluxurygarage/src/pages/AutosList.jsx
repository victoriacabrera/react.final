import { Link } from "react-router-dom";
import "../styles/autosList.css";
import "../styles/footer.css";

export default function AutosList() {
  return (
    <main className="autos-page">
      {/* Header con imagen */}
      <header className="header-with-image">
        <div className="dimmer" />

        {/* Título central */}
        <div className="page-title">
          <h1 className="main-title">The Luxury Garage</h1>
          <p className="subtitle">Innovación, diseño, excelencia</p>
        </div>
      </header>

      {/* Galería de autos */}
      <Link
        to="/autos/x6"
        className="gallery-image image-1"
        aria-label="BMW X6"
      >
        <div className="image-overlay" />
        <div className="image-content">
          <p className="image-text">Ver detalles</p>
        </div>
      </Link>
      <h3 className="image-title title-1">BMW X6</h3>

      <Link
        to="/autos/m240"
        className="gallery-image image-2"
        aria-label="BMW M240i xDrive Coupé"
      >
        <div className="image-overlay" />
        <div className="image-content">
          <p className="image-text">Ver detalles</p>
        </div>
      </Link>
      <h3 className="image-title title-2">BMW M240i xDrive Coupé</h3>

      <Link
        to="/autos/m3"
        className="gallery-image image-3"
        aria-label="BMW M3 Competition"
      >
        <div className="image-overlay" />
        <div className="image-content">
          <p className="image-text">Ver detalles</p>
        </div>
      </Link>
      <h3 className="image-title title-3">BMW M3 Competition</h3>

      <Link
        to="/autos/x6m"
        className="gallery-image image-4"
        aria-label="BMW X6 M"
      >
        <div className="image-overlay" />
        <div className="image-content">
          <p className="image-text">Ver detalles</p>
        </div>
      </Link>
      <h3 className="image-title title-4">BMW X6 M</h3>

      <Link
        to="/autos/serie4"
        className="gallery-image image-5"
        aria-label="BMW Serie 4 Coupé"
      >
        <div className="image-overlay" />
        <div className="image-content">
          <p className="image-text">Ver detalles</p>
        </div>
      </Link>
      <h3 className="image-title title-5">BMW Serie 4 Coupé</h3>

      <Link
        to="/autos/z4"
        className="gallery-image image-6"
        aria-label="BMW Z4 Roadster"
      >
        <div className="image-overlay" />
        <div className="image-content">
          <p className="image-text">Ver detalles</p>
        </div>
      </Link>
      <h3 className="image-title title-6">BMW Z4 Roadster</h3>

      {/* ===== FOOTER ===== */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-columns">
            <div className="footer-column">
              <h4>Compañía</h4>
              <ul>
                <li>Quiénes somos</li>
                <li>Sucursales</li>
                <li>Trabajá con nosotros</li>
              </ul>
            </div>

            <div className="footer-column">
              <h4>Servicios</h4>
              <ul>
                <li>Test Drive</li>
                <li>Postventa</li>
                <li>Financiación</li>
              </ul>
            </div>

            <div className="footer-column">
              <h4>Contacto</h4>
              <ul>
                <li>consultas@theluxurygarage.com</li>
                <li>+54 11 5555 8888</li>
                <li>Buenos Aires, AR</li>
              </ul>
            </div>
          </div>

          <div className="social-icons">
            <div className="social-icon">IG</div>
            <div className="social-icon">FB</div>
            <div className="social-icon">YT</div>
          </div>
        </div>
      </footer>
    </main>
  );
}
