import React, { useState, useEffect } from 'react';
import api from '../services/api';

const Driver = () => {
  const [drivers, setDrivers] = useState([]);
  const [name, setName] = useState('');

  useEffect(() => {
    api.get('/drivers').then(response => {
      setDrivers(response.data);
    });
  }, []);

  const handleAddDriver = () => {
    api.post('/drivers', { name }).then(response => {
      setDrivers([...drivers, response.data]);
      setName('');
    });
  };

  return (
    <div>
      <h2>Cadastro de Motoristas</h2>
      <input type="text" placeholder="Nome" value={name} onChange={e => setName(e.target.value)} />
      <button onClick={handleAddDriver}>Adicionar</button>
      <ul>
        {drivers.map(driver => (
          <li key={driver.id}>{driver.name}</li>
        ))}
      </ul>
    </div>
  );
};

export default Driver;