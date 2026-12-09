import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import EmbedUtilidad from "./components/EmbedUtilidad";

import Home from "./pages/Home";
import SobreMi from "./pages/SobreMi";
import Proyectos from "./pages/Proyectos";
import Certificados from "./pages/Certificados";
import Cv from "./pages/Cv";
import Contacto from "./pages/Contacto";

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <Navbar />

        <main className="main-content">
          <div className="container">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/sobre-mi" element={<SobreMi />} />
              <Route path="/proyectos" element={<Proyectos />} />
              <Route path="/certificados" element={<Certificados />} />
              <Route path="/cv" element={<Cv />} />
              <Route path="/contacto" element={<Contacto />} />

              {/* Utilidades ocultas */}
              <Route
                path="/utilidades/qa-mails"
                element={
                  <EmbedUtilidad
                    src="https://qa-mails-soporte-programas.netlify.app/"
                    title="Generador de Mails QA — Equipo ANSES"
                  />
                }
              />
              <Route
                path="/utilidades/firmas-av"
                element={
                  <EmbedUtilidad
                    src="https://kamuerre.github.io/firmasAV/"
                    title="Generador de Firmas — América Virtual"
                    maxWidth="900px"
                    minHeight="820px"
                  />
                }
              />
              <Route
                path="/utilidades/enlaces-equipo"
                element={
                  <EmbedUtilidad
                    src="https://enlaces-equipos.netlify.app/"
                    title="Gestor de Enlaces del Equipo"
                    maxWidth="1024px"
                    minHeight="840px"
                  />
                }
              />
            </Routes>
          </div>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}
