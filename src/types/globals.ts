export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  rol: "admin" | "ruta" | "control_cambios";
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
  description: string;
}

export interface Session {
  id: string;
  creatorId: string;
  creatorName: string;
  vehicleName: string;
  route: string[];
  amount: number;
  startTime: Date;
  endTime?: Date;
  status: 'active' | 'completed' | 'cancelled';
  novelties?: NoveltyOnSession[];
  participants: {
    id: string;
    name: string;
    joinedAt: Date;
  }[];
  pendingInvitations?: {
    userId: string;
    userName: string;
    userEmail: string;
    invitedAt: Date;
  }[];
}

export interface Novelty {
  id: string;
  name: string;
  type: "Adición a venta" | "Registro informativo" | "Descuento en venta";
}

export interface NoveltyOnSession {
  id: string;
  registrador: string;
  client: string;
  population: string;
  noveltyType: string;
  detail: string;
  value: number;
  createdAt: string;
  updatedAt?: string;
  hasChange?: boolean;
  changeReviewedBy?: string;
  changeReviewedAt?: string;
  // Campos para transferencia
  hasTransfer?: boolean;
  transferReviewedBy?: string;
  transferReviewedAt?: string;
  isPending?: boolean;
}