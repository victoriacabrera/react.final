import "../styles/cotizacion.css";

export default function Cotizacion() {
  const handleSubmit = (e) => {
    e.preventDefault();
    const msg = document.querySelector(".success-message");
    msg.style.display = "block";
    e.target.reset();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <header className="cotizacion-header">
        <div className="left">
          <img src="/assets/bmw/imagenes/logo.png" alt="BMW" />
        </div>
        <a href="/" className="btn-volver">
          Volver al inicio
        </a>
      </header>

      <main className="cotizacion-container">
        <h1>Solicitá tu cotización</h1>
        <img
          src="/assets/bmw/imagenes/fotobmw.jpg"
          alt="BMW"
          className="car-image"
        />

        <form onSubmit={handleSubmit}>
          <input type="text" name="nombre" placeholder="Nombre" required />
          <input type="text" name="apellido" placeholder="Apellido" required />
          <input
            type="email"
            name="email"
            placeholder="Correo electrónico"
            required
          />
          <input type="tel" name="telefono" placeholder="Teléfono" required />
          <select name="version" required>
            <option value="">Seleccione la llanta</option>
            <option>Standard</option>
            <option>Sport</option>
            <option>Luxury</option>
          </select>
          <textarea
            name="comentario"
            placeholder="Comentarios o detalles adicionales..."
          ></textarea>
          <button type="submit">Enviar cotización</button>
        </form>

        <div className="success-message">
          ✅ Tu información fue enviada correctamente. Nos contactaremos a la
          brevedad.
        </div>
      </main>
    </>
  );
}
