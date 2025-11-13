import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";

import AutosList from "./pages/AutosList";
import AutoPage from "./pages/AutoPage";
import ThreeDPage from "./pages/ThreeDPage";
import ConfigurarPage from "./pages/ConfigurarPage";
import RegistroPage from "./pages/RegistroPage";
import TestDrive from "./pages/TestDrive";
import QuienesSomos from "./pages/QuienesSomos";
import Cotizacion from "./pages/Cotizacion";
import Contacto from "./pages/Contacto";

export default function App() {
  const location = useLocation();

  // Mostrar el header solo en la página de autos
  const mostrarHeader = location.pathname === "/autos";

  // Ocultar el footer solo en la página de autos
  const mostrarFooter = location.pathname !== "/autos";

  return (
    <>
      {mostrarHeader && <Header />}

      <Routes>
        <Route path="/" element={<Navigate to="/autos" replace />} />
        <Route path="/autos" element={<AutosList />} />
        <Route path="/autos/:id" element={<AutoPage />} />
        <Route path="/autos/:id/3d" element={<ThreeDPage />} />

        {/* 👇 Configurador */}
        <Route path="/configurar" element={<ConfigurarPage />} />
        <Route path="/configurar/:id" element={<ConfigurarPage />} />

        <Route path="/registrarse" element={<RegistroPage />} />
        <Route path="/testdrive" element={<TestDrive />} />
        <Route path="/quienes-somos" element={<QuienesSomos />} />
        <Route path="/cotizacion" element={<Cotizacion />} />
        <Route path="/contacto" element={<Contacto />} />

        <Route path="*" element={<Navigate to="/autos" replace />} />
      </Routes>

      {mostrarFooter && <Footer />}
    </>
  );
}
