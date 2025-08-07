export interface Vehicle {
  id: number;
  plate: string;
  brand: string;
  model: string;
  year: number;
  driverId?: number;
}