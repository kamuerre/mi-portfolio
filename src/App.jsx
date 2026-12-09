import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import SobreMi from "./pages/SobreMi";
import Proyectos from "./pages/Proyectos";
import Certificados from "./pages/Certificados";
import Cv from "./pages/Cv";
import Contacto from "./pages/Contacto";
import QaMails from "./pages/QaMails";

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
              <Route path="/utilidades/qa-mails" element={<QaMails />} />
            </Routes>
          </div>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}
