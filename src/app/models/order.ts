export interface OrderItem {
  productId: string;
  name: string;
  unitPrice: number;
  quantity: number;
}

export interface Order {
  id?: string;
  userId: string;
  createdAt: string;
  items: OrderItem[];
  total: number;
}

export type NewOrder = Omit<Order, 'id'>;
