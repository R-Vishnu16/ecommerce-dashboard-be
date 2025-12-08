import prisma from "../prisma/client";
import { CreateCustomerDTO, UpdateCustomerDTO } from "../types/customer.types";

export class CustomerService {
  async create(data: CreateCustomerDTO) {
    return await prisma.customer.create({ data: data as any });
  }

  async getAll() {
    return await prisma.customer.findMany({
      include: {
        _count: {
          select: { orders: true }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    });
  }

  async getById(id: string) {
    const customer = await prisma.customer.findUnique({ where: { id } });
    if (!customer) throw new Error("Customer not found");
    return customer;
  }

  async update(id: string, data: UpdateCustomerDTO) {
    const customer = await prisma.customer.update({ where: { id }, data });
    return customer;
  }

  async delete(id: string) {
    await prisma.customer.delete({ where: { id } });
    return { message: "Customer deleted successfully" };
  }
}
