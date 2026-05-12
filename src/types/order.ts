export interface Order {
  id: string;
  description: string;
  userId: string;
  createdAt: string;
  updatedAt: string;
}

export interface OrderUserSnapshot {
  id: string;
  cpf: string;
  rg: string;
  name: string;
  age: number;
  email: string;
  login: string;
  active: boolean;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
}

export interface OrderWithUser extends Order {
  user: OrderUserSnapshot;
}

export interface CreateOrderDTO {
  userId: string;
  description: string;
}

export interface UpdateOrderDTO {
  userId: string;
  description: string;
}
