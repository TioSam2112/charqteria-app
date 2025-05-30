export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  rol: string;
}

export interface Vehicle {
  id: string;
  plate: string;
  brand: string;
  model: string;
  year: number;
  status: 'active' | 'maintenance' | 'inactive';
}

export interface Population {
  id: string;
  name: string;
}