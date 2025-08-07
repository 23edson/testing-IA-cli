import { Request, Response } from 'express';
import { vehicles } from '../models/inMemoryDb';
import { Vehicle } from '../models/vehicle';

let nextVehicleId = 1;

export const getVehicles = (req: Request, res: Response) => {
  res.json(vehicles);
};

export const createVehicle = (req: Request, res: Response) => {
  const { plate, brand, model, year } = req.body;
  const newVehicle: Vehicle = { id: nextVehicleId++, plate, brand, model, year };
  vehicles.push(newVehicle);
  res.status(201).json(newVehicle);
};

export const updateVehicle = (req: Request, res: Response) => {
  const { id } = req.params;
  const { plate, brand, model, year, driverId } = req.body;
  const vehicleIndex = vehicles.findIndex(v => v.id === parseInt(id));
  if (vehicleIndex === -1) {
    return res.status(404).send('Vehicle not found');
  }
  const updatedVehicle = { ...vehicles[vehicleIndex], plate, brand, model, year, driverId };
  vehicles[vehicleIndex] = updatedVehicle;
  res.json(updatedVehicle);
};

export const deleteVehicle = (req: Request, res: Response) => {
  const { id } = req.params;
  const vehicleIndex = vehicles.findIndex(v => v.id === parseInt(id));
  if (vehicleIndex === -1) {
    return res.status(404).send('Vehicle not found');
  }
  vehicles.splice(vehicleIndex, 1);
  res.status(204).send();
};