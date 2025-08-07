import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import vehicleRoutes from './routes/vehicleRoutes';
import driverRoutes from './routes/driverRoutes';

const app = express();
const port = 3001;

app.use(cors());
app.use(bodyParser.json());

app.use('/vehicles', vehicleRoutes);
app.use('/drivers', driverRoutes);

app.listen(port, () => {
  console.log(`Backend running on http://localhost:${port}`);
});