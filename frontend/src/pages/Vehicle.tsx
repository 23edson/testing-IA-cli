import React, { useState, useEffect } from 'react';
import api from '../services/api';

const Vehicle = () => {
  const [vehicles, setVehicles] = useState([]);
  const [plate, setPlate] = useState('');
  const [brand, setBrand] = useState('');
  const [model, setModel] = useState('');
  const [year, setYear] = useState('');

  useEffect(() => {
    api.get('/vehicles').then(response => {
      setVehicles(response.data);
    });
  }, []);

  const handleAddVehicle = () => {
    api.post('/vehicles', { plate, brand, model, year: parseInt(year) }).then(response => {
      setVehicles([...vehicles, response.data]);
      setPlate('');
      setBrand('');
      setModel('');
      setYear('');
    });
  };

  return (
    <div>
      <h2>Cadastro de Veículos</h2>
      <input type="text" placeholder="Placa" value={plate} onChange={e => setPlate(e.target.value)} />
      <input type="text" placeholder="Marca" value={brand} onChange={e => setBrand(e.target.value)} />
      <input type="text" placeholder="Modelo" value={model} onChange={e => setModel(e.target.value)} />
      <input type="number" placeholder="Ano" value={year} onChange={e => setYear(e.target.value)} />
      <button onClick={handleAddVehicle}>Adicionar</button>
      <ul>
        {vehicles.map(vehicle => (
          <li key={vehicle.id}>{vehicle.plate} - {vehicle.brand} {vehicle.model} ({vehicle.year})</li>
        ))}
      </ul>
    </div>
  );
};

export default Vehicle;