import prisma from "../prisma/client";
import { CreateProductDTO, UpdateProductDTO } from "../types/product.types";

export class ProductService {
  async create(data: CreateProductDTO) {
    const product = await prisma.product.create({
      data: { ...data, status: data.status ?? "ACTIVE" },
    });
    return product;
  }

  async getAll() {
    return await prisma.product.findMany();
  }

  async getById(id: string) {
    const product = await prisma.product.findUnique({ where: { id } });
    if (!product) throw new Error("Product not found");
    return product;
  }

  async update(id: string, data: UpdateProductDTO) {
    const product = await prisma.product.update({
      where: { id },
      data,
    });
    return product;
  }

  async delete(id: string) {
    await prisma.product.delete({ where: { id } });
    return { message: "Product deleted successfully" };
  }
}

