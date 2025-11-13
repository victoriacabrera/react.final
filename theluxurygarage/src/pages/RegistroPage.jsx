import "../styles/registrarse.css";

export default function RegistrarsePage() {
  // función para manejar el envío del formulario
  const registrarse = (e) => {
    e.preventDefault();
    alert("✅ ¡Te has registrado con éxito!");
    e.target.reset(); // limpia el formulario
  };

  return (
    <>
      <header className="reg">
        <div className="left">
          <img src="/assets/bmw/imagenes/logo.png" alt="BMW" />
        </div>
        <a href="/">Volver al inicio</a>
      </header>

      {/* FORMULARIO */}
      <div className="form-container">
        <form onSubmit={registrarse}>
          <fieldset>
            <legend>Registro en The Luxury Garage</legend>

            <label htmlFor="apellido">Apellido:</label>
            <input
              type="text"
              id="apellido"
              placeholder="Ingrese su apellido"
            />

            <label htmlFor="nombre">Nombre:</label>
            <input type="text" id="nombre" placeholder="Ingrese su nombre" />

            <label>Sexo:</label>
            <div className="radio-group">
              <label className="radio-item">
                <input
                  type="radio"
                  id="femenino"
                  name="sexo"
                  value="Femenino"
                />{" "}
                Femenino
              </label>
              <label className="radio-item">
                <input
                  type="radio"
                  id="masculino"
                  name="sexo"
                  value="Masculino"
                />{" "}
                Masculino
              </label>
            </div>

            <label htmlFor="fecha_nacimiento">Fecha de nacimiento:</label>
            <input
              type="date"
              id="fecha_nacimiento"
              name="fecha_nacimiento"
              required
            />

            <label htmlFor="email">Email:</label>
            <input type="email" id="email" placeholder="Ingrese su mail" />

            <label htmlFor="usuario">Usuario:</label>
            <input type="text" id="usuario" placeholder="Ingrese su usuario" />

            <label htmlFor="password">Contraseña:</label>
            <input
              type="password"
              id="password"
              placeholder="Ingrese su contraseña"
            />
          </fieldset>

          <button type="submit">ENVIAR</button>
        </form>
      </div>
    </>
  );
}
