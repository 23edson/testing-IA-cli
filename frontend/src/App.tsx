import React from 'react';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import Vehicle from './pages/Vehicle';
import Driver from './pages/Driver';
import DriverVehicles from './pages/DriverVehicles';

function App() {
  return (
    <Router>
      <div>
        <nav>
          <ul>
            <li>
              <Link to="/vehicles">Cadastro de Veículos</Link>
            </li>
            <li>
              <Link to="/drivers">Cadastro de Motoristas</Link>
            </li>
            <li>
              <Link to="/driver-vehicles">Consulta de Veículos por Motorista</Link>
            </li>
          </ul>
        </nav>

        <hr />

        <Routes>
          <Route path="/vehicles" element={<Vehicle />} />
          <Route path="/drivers" element={<Driver />} />
          <Route path="/driver-vehicles" element={<DriverVehicles />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;