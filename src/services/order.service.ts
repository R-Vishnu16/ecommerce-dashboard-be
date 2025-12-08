import prisma from "../prisma/client";
import { CreateOrderDTO, UpdateOrderDTO } from "../types/order.types";

export class OrderService {
  async create(data: CreateOrderDTO) {
    return await prisma.order.create({ data: data as any });
  }

  async getAll() {
    return await prisma.order.findMany({
      include: {
        customer: true,
        orderItems: true,
      },
      orderBy: {
        createdAt: 'desc'
      }
    });
  }

  async getById(id: string) {
    const order = await prisma.order.findUnique({ where: { id } });
    if (!order) throw new Error("Order not found");
    return order;
  }

  async update(id: string, data: UpdateOrderDTO) {
    const order = await prisma.order.update({ where: { id }, data });
    return order;
  }

  async delete(id: string) {
    await prisma.order.delete({ where: { id } });
    return { message: "Order deleted successfully" };
  }
}
