import "../styles/contacto.css";

export default function ContactoPage() {
  return (
    <>
      <header className="contacto-header">
        <div className="left">
          <img
            src="/assets/bmw/imagenes/logo.png"
            alt="Logo The Luxury Garage"
          />
        </div>
        <a href="/">Volver al inicio</a>
      </header>

      <main className="contacto">
        <h2>Contacto</h2>
        <p>
          En <span className="resaltado">The Luxury Garage</span> queremos
          escucharte.
          <br />
          Podés comunicarte con nosotros a través de los siguientes medios:
        </p>

        <div className="info-box">
          <p>
            <strong>Email:</strong>{" "}
            <a href="mailto:contacto@theluxurygarage.com">
              contacto@theluxurygarage.com
            </a>
          </p>
          <p>
            <strong>Teléfono:</strong>{" "}
            <span className="resaltado">+54 11 5555 8888</span>
          </p>
          <p>
            <strong>Instagram:</strong>{" "}
            <a
              href="https://instagram.com/theluxurygarage"
              target="_blank"
              rel="noopener noreferrer"
            >
              @theluxurygarage
            </a>
          </p>
          <p>
            <strong>Facebook:</strong>{" "}
            <a
              href="https://facebook.com/theluxurygarage"
              target="_blank"
              rel="noopener noreferrer"
            >
              /theluxurygarage
            </a>
          </p>
        </div>

        <p className="closing">
          “Lujo, innovación y pasión por conducir. Siempre a tu lado.”
        </p>
      </main>
    </>
  );
}
