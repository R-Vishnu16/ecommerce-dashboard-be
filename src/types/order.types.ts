export interface CreateOrderDTO {
  customerId: string;
  total: number;
  status?: "PENDING" | "DELIVERED" | "CANCELLED";
  payment?: "PAID" | "UNPAID" | "REFUNDED";
}

export interface UpdateOrderDTO {
  status?: "PENDING" | "DELIVERED" | "CANCELLED";
  payment?: "PAID" | "UNPAID" | "REFUNDED";
  total?: number;
}
