import React, { useState, useEffect } from 'react';
import api from '../services/api';

const DriverVehicles = () => {
  const [drivers, setDrivers] = useState([]);
  const [selectedDriver, setSelectedDriver] = useState('');
  const [vehicles, setVehicles] = useState([]);

  useEffect(() => {
    api.get('/drivers').then(response => {
      setDrivers(response.data);
    });
  }, []);

  useEffect(() => {
    if (selectedDriver) {
      api.get(`/drivers/${selectedDriver}/vehicles`).then(response => {
        setVehicles(response.data);
      });
    } else {
      setVehicles([]);
    }
  }, [selectedDriver]);

  return (
    <div>
      <h2>Consulta de Veículos por Motorista</h2>
      <select onChange={e => setSelectedDriver(e.target.value)} value={selectedDriver}>
        <option value="">Selecione um motorista</option>
        {drivers.map(driver => (
          <option key={driver.id} value={driver.id}>{driver.name}</option>
        ))}
      </select>
      <ul>
        {vehicles.map(vehicle => (
          <li key={vehicle.id}>{vehicle.plate} - {vehicle.brand} {vehicle.model}</li>
        ))}
      </ul>
    </div>
  );
};

export default DriverVehicles;