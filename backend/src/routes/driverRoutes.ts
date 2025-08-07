import { Router } from 'express';
import { getDrivers, createDriver, getVehiclesByDriver } from '../controllers/driverController';

const router = Router();

router.get('/', getDrivers);
router.post('/', createDriver);
router.get('/:driverId/vehicles', getVehiclesByDriver);

export default router;