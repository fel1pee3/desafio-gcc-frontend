import type {
  CreateOrderDTO,
  OrderWithUser,
  UpdateOrderDTO,
} from '../types/order';
import { api } from './api';

export async function fetchOrders(): Promise<OrderWithUser[]> {
  const { data } = await api.get<OrderWithUser[]>('/orders');
  return data;
}

export async function fetchOrderById(id: string): Promise<OrderWithUser> {
  const { data } = await api.get<OrderWithUser>(`/orders/${id}`);
  return data;
}

export async function fetchOrdersByUser(
  userId: string,
): Promise<OrderWithUser[]> {
  const { data } = await api.get<OrderWithUser[]>(`/orders/user/${userId}`);
  return data;
}

export async function createOrder(body: CreateOrderDTO): Promise<OrderWithUser> {
  const { data } = await api.post<OrderWithUser>('/orders', body);
  return data;
}

export async function updateOrder(
  id: string,
  body: UpdateOrderDTO,
): Promise<OrderWithUser> {
  const { data } = await api.patch<OrderWithUser>(`/orders/${id}`, body);
  return data;
}

export async function deleteOrder(id: string): Promise<{ message: string }> {
  const { data } = await api.delete<{ message: string }>(`/orders/${id}`);
  return data;
}
