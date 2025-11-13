import "../styles/quienesSomos.css";

export default function QuienesSomosPage() {
  return (
    <>
      <header className="quienes">
        <div className="left">
          <img src="/assets/bmw/imagenes/logo.png" alt="BMW" />
        </div>
        <a href="/">Volver al inicio</a>
      </header>

      <main className="quienes">
        <section className="quienes-somos">
          <div>
            <h1>¿Quiénes somos?</h1>
            <h2>Excelencia, innovación y servicio premium</h2>
            <p>
              En <span className="resaltado">The Luxury Garage</span> somos un
              equipo apasionado por el automovilismo y la tecnología. Combinamos
              diseño, performance y un servicio de clase mundial para que tu
              experiencia BMW sea única.
            </p>
            <p>
              Nuestra misión es ofrecer soluciones personalizadas, desde{" "}
              <span className="resaltado">test drives</span> hasta{" "}
              <span className="resaltado">financiación</span> y posventa, con un
              enfoque honesto y cercano.
            </p>
          </div>
          <div>
            <img src="/assets/bmw/imagenes/bmw.jpg" alt="Showroom" />
          </div>
        </section>
      </main>
    </>
  );
}
