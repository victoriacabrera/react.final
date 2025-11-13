import { NavLink } from "react-router-dom";
import "../styles/header.css";

export default function Header() {
  return (
    <header className="site-header">
      <div className="header-container">
        <NavLink to="/" className="logo-link">
          <img
            src="/assets/bmw/imagenes/logo.png"
            alt="The Luxury Garage"
            className="logo"
          />
        </NavLink>

        <nav className="nav">
          <NavLink to="/testdrive" className="nav-link">
            Agendar test drive
          </NavLink>
          <NavLink to="/configurar" className="nav-link">
            Configura tu auto
          </NavLink>
          <NavLink to="/quienes-somos" className="nav-link">
            ¿Quiénes somos?
          </NavLink>
          <NavLink to="/contacto" className="nav-link">
            Contacto
          </NavLink>
          <NavLink to="/registrarse" className="nav-link">
            Registrarse
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
