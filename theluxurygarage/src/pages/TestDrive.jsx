import "../styles/testdrive.css";
import { Link } from "react-router-dom";

export default function TestDrivePage() {
  return (
    <main className="testdrive-page">
      <header className="test">
        <div className="left">
          <img src="/assets/bmw/imagenes/logo.png" alt="BMW" />
        </div>
        <a href="/">Volver al inicio</a>
      </header>

      {/* Formulario centrado en pantalla */}
      <form className="testdrive">
        <h2>Reservá tu Test Drive</h2>

        <label>Nombre y apellido</label>
        <input type="text" placeholder="Juan Pérez" required />

        <label>Email</label>
        <input type="email" placeholder="juan@mail.com" required />

        <label>Teléfono</label>
        <input type="tel" placeholder="+54 9 ..." required />

        <label>Modelo</label>
        <select required>
          <option value="">Seleccioná…</option>
          <option>BMW X6</option>
          <option>BMW M240i xDrive Coupé</option>
          <option>BMW M3 Competition</option>
          <option>BMW X6 M</option>
          <option>BMW Serie 4 Coupé</option>
          <option>BMW Z4 Roadster</option>
        </select>

        <label>Fecha preferida</label>
        <input type="date" required />

        <button type="submit">Reservar</button>
      </form>
    </main>
  );
}
