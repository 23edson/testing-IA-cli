import { Request, Response } from 'express';
import { drivers, vehicles } from '../models/inMemoryDb';
import { Driver } from '../models/driver';

let nextDriverId = 1;

export const getDrivers = (req: Request, res: Response) => {
  res.json(drivers);
};

export const createDriver = (req: Request, res: Response) => {
  const { name } = req.body;
  const newDriver: Driver = { id: nextDriverId++, name };
  drivers.push(newDriver);
  res.status(201).json(newDriver);
};

export const getVehiclesByDriver = (req: Request, res: Response) => {
    const { driverId } = req.params;
    const driverVehicles = vehicles.filter(v => v.driverId === parseInt(driverId));
    res.json(driverVehicles);
};