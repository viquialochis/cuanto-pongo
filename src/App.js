import React from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate } from "react-router-dom";
import CalculadorGastos from './Componentes/CalculadorGastos';
import Ayuda from './Componentes/Ayuda';
import Landing from './Componentes/Landing';
import Footer from './Componentes/Footer';
import Menu from './Componentes/Menu';

function App() {
  return (
    <Router>
      <div className="pagina">
        <Menu />
        <main className="contenido">
          <Routes>
            <Route path="/" element={<Navigate to="/cuanto-pongo/calcular" replace />} />
            <Route path="/cuanto-pongo/calcular" element={<CalculadorGastos />} />
            <Route path="/cuanto-pongo" element={<Landing />} />
            <Route path="/cuanto-pongo/ayuda" element={<Ayuda />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
