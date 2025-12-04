import prisma from "../prisma/client";
import { getDateRange } from "../utils/dateRange";

class AnalyticsService {
  async getOverview(period: string) {
    const { from, to } = getDateRange(period);

    const revenue = await prisma.order.aggregate({
      _sum: { total: true },
      where: { createdAt: { gte: from, lte: to }, status: "DELIVERED" }
    });

    const orders = await prisma.order.count({
      where: { createdAt: { gte: from, lte: to } }
    });

    const customers = await prisma.customer.count({
      where: { createdAt: { gte: from, lte: to } } as any
    });

    const products = await prisma.product.count();

    return {
      totalRevenue: revenue._sum.total || 0,
      totalOrders: orders,
      totalCustomers: customers,
      totalProducts: products,
    };
  }

  async getSales(period: string) {
    const { from, to } = getDateRange(period);

    const gross = await prisma.order.aggregate({
      _sum: { total: true },
      where: { createdAt: { gte: from, lte: to } }
    });

    return {
      grossSales: gross._sum.total || 0,
    };
  }

  async getProducts(period: string) {
    const lowStock = await prisma.product.count({ where: { stock: { lt: 10 } } });
    const outOfStock = await prisma.product.count({ where: { stock: 0 } });

    return { lowStock, outOfStock };
  }

  async getCustomers(period: string) {
    const { from, to } = getDateRange(period);
    return {
      newCustomers: await prisma.customer.count({ 
        where: { createdAt: { gte: from, lte: to } } as any
      })
    };
  }

  async getInventory() {
    const total = await prisma.product.aggregate({
      _sum: { stock: true }
    });
    return { totalInventory: total._sum.stock || 0 };
  }

  async getOrders(period: string) {
    const { from, to } = getDateRange(period);
    return {
      orders: await prisma.order.count({ where: { createdAt: { gte: from, lte: to }}})
    };
  }

  async getReturns(period: string) {
    const { from, to } = getDateRange(period);
    return {
      returns: await prisma.order.count({
        where: { createdAt: { gte: from, lte: to }, status: "RETURNED" }
      })
    };
  }
}

export default new AnalyticsService();
