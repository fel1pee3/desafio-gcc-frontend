import type { Order } from './order';

export interface User {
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
  orders?: Order[];
}

export interface CreateUserDTO {
  cpf: string;
  rg: string;
  name: string;
  age: number;
  email: string;
  login: string;
  password: string;
}

export interface UpdateUserDTO {
  cpf?: string;
  rg?: string;
  name?: string;
  age?: number;
  email?: string;
  login?: string;
  password?: string;
}
