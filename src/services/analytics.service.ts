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

    // Reusing logic for Sales Trend and Category Data for Overview
    const allOrderItems = await prisma.orderItem.findMany({
      where: { createdAt: { gte: from, lte: to } },
      select: {
        price: true,
        createdAt: true,
        product: { select: { category: true } }
      }
    });

    const trendMap = new Map<string, { sales: number, orders: number, visitors: number }>();
    const categoryMap = new Map<string, number>();

    allOrderItems.forEach(item => {
      // Trend
      const date = new Date(item.createdAt);
      const key = period === 'year' ? date.toLocaleString('default', { month: 'short' }) : date.toLocaleDateString();
      const currentTrend = trendMap.get(key) || { sales: 0, orders: 0, visitors: 0 };
      trendMap.set(key, {
        sales: currentTrend.sales + item.price,
        orders: currentTrend.orders + 1,
        visitors: (currentTrend.orders + 1) * 5
      });

      // Category
      const cat = item.product.category;
      categoryMap.set(cat, (categoryMap.get(cat) || 0) + item.price);
    });

    const salesTrend = Array.from(trendMap.entries()).map(([name, data]) => ({
      name,
      month: name,
      sales: data.sales,
      orders: data.orders,
      visitors: data.visitors
    }));

    const categoryData = Array.from(categoryMap.entries()).map(([name, amount]) => ({
      name,
      amount,
      value: 0
    }));
    const totalSales = categoryData.reduce((sum, item) => sum + item.amount, 0);
    categoryData.forEach(item => item.value = totalSales ? Math.round((item.amount / totalSales) * 100) : 0);

    const totalVisitors = salesTrend.reduce((sum, item) => sum + item.visitors, 0);
    const conversionRate = totalVisitors > 0 ? ((orders / totalVisitors) * 100) : 0;

    // Mocked Regional Data
    const regionalPerformance = [
      { region: 'North America', sales: 45000, growth: 12 },
      { region: 'Europe', sales: 32000, growth: 8 },
      { region: 'Asia Pacific', sales: 28000, growth: 15 },
      { region: 'Latin America', sales: 12000, growth: 5 },
      { region: 'Middle East', sales: 8000, growth: 3 },
    ];

    const productOrdersByRegion = [
      { region: 'North America', electronics: 40, clothing: 30, homeGarden: 20, sports: 10 },
      { region: 'Europe', electronics: 35, clothing: 40, homeGarden: 15, sports: 10 },
      { region: 'Asia Pacific', electronics: 50, clothing: 25, homeGarden: 15, sports: 10 },
      { region: 'Latin America', electronics: 20, clothing: 50, homeGarden: 20, sports: 10 },
      { region: 'Middle East', electronics: 45, clothing: 20, homeGarden: 25, sports: 10 },
    ];

    return {
      totalRevenue: revenue._sum.total || 0,
      totalOrders: orders,
      totalCustomers: customers,
      totalProducts: products,
      totalVisitors,
      conversionRate,
      salesTrend,
      categoryData,
      regionalPerformance,
      productOrdersByRegion
    };
  }

  async getSales(period: string) {
    const { from, to } = getDateRange(period);

    const gross = await prisma.order.aggregate({
      _sum: { total: true },
      where: { createdAt: { gte: from, lte: to } }
    });

    const grossSales = gross._sum.total || 0;
    const ordersCount = await prisma.order.count({ where: { createdAt: { gte: from, lte: to } } });

    // Derived metrics
    const netSales = grossSales * 0.92; // Assuming 8% tax/deductions
    const avgOrderValue = ordersCount > 0 ? grossSales / ordersCount : 0;
    const profitMargin = 28.4; // Estimated/Fixed for now

    // Revenue by Channel (Estimated distribution)
    const revenueByChannel = [
      { name: 'Direct', value: 45, amount: grossSales * 0.45 },
      { name: 'Social Media', value: 25, amount: grossSales * 0.25 },
      { name: 'Email', value: 18, amount: grossSales * 0.18 },
      { name: 'Paid Ads', value: 12, amount: grossSales * 0.12 },
    ];

    // Sales Trend for chart
    const orders = await prisma.order.findMany({
      where: { createdAt: { gte: from, lte: to } },
      select: { total: true, createdAt: true }
    });

    const trendMap = new Map<string, number>();
    orders.forEach(o => {
      const date = new Date(o.createdAt);
      const key = period === 'year' ? date.toLocaleString('default', { month: 'short' }) : date.toLocaleDateString();
      trendMap.set(key, (trendMap.get(key) || 0) + o.total);
    });

    const salesTrend = Array.from(trendMap.entries()).map(([name, sales]) => ({
      name,
      month: name,
      sales
    }));

    return {
      grossSales,
      netSales,
      avgOrderValue,
      profitMargin,
      salesTrend,
      revenueByChannel
    };
  }

  async getProducts(period: string) {
    const { from, to } = getDateRange(period);

    const totalProducts = await prisma.product.count();
    const lowStock = await prisma.product.count({ where: { stock: { lt: 10 } } });
    const outOfStock = await prisma.product.count({ where: { stock: 0 } });

    // Top Products
    const topSelling = await prisma.orderItem.groupBy({
      by: ['productId'],
      _sum: { quantity: true, price: true },
      orderBy: { _sum: { price: 'desc' } },
      take: 5,
      where: { createdAt: { gte: from, lte: to } }
    });

    const topProductDetails = await prisma.product.findMany({
      where: { id: { in: topSelling.map(item => item.productId) } }
    });

    const topProducts = topSelling.map(item => {
      const product = topProductDetails.find(p => p.id === item.productId);
      return {
        name: product?.name || 'Unknown',
        sales: item._sum.quantity || 0,
        revenue: item._sum.price || 0
      };
    });

    const bestSeller = topProducts[0] || { name: 'N/A', sales: 0 };

    // Category Sales
    const allOrderItems = await prisma.orderItem.findMany({
      where: { createdAt: { gte: from, lte: to } },
      select: {
        price: true,
        createdAt: true,
        product: {
          select: { category: true }
        }
      }
    });

    const categoryMap = new Map<string, number>();
    allOrderItems.forEach(item => {
      const cat = item.product.category;
      const current = categoryMap.get(cat) || 0;
      categoryMap.set(cat, current + item.price);
    });

    const categorySales = Array.from(categoryMap.entries()).map(([name, amount]) => ({
      name,
      amount,
      value: 0
    }));

    const totalSales = categorySales.reduce((sum, item) => sum + item.amount, 0);
    categorySales.forEach(item => item.value = totalSales ? Math.round((item.amount / totalSales) * 100) : 0);

    // Sales Trend (Daily/Monthly based on period)
    const trendMap = new Map<string, { sales: number, orders: number, visitors: number }>();
    allOrderItems.forEach(item => {
      const date = new Date(item.createdAt);
      const key = period === 'year'
        ? date.toLocaleString('default', { month: 'short' })
        : date.toLocaleDateString();

      const current = trendMap.get(key) || { sales: 0, orders: 0, visitors: 0 };
      trendMap.set(key, {
        sales: current.sales + item.price,
        orders: current.orders + 1,
        visitors: (current.orders + 1) * 5 // Estimated visitors
      });
    });

    const salesTrend = Array.from(trendMap.entries()).map(([name, data]) => ({
      name,
      month: name, // For chart compatibility
      sales: data.sales,
      orders: data.orders,
      visitors: data.visitors
    }));

    return {
      totalProducts,
      lowStock,
      outOfStock,
      bestSeller,
      topProducts,
      categoryData: categorySales, // Renamed for frontend compatibility
      salesData: salesTrend // Renamed for frontend compatibility
    };
  }

  async getCustomers(period: string) {
    const { from, to } = getDateRange(period);

    const totalCustomers = await prisma.customer.count();
    const newCustomers = await prisma.customer.count({
      where: { createdAt: { gte: from, lte: to } } as any
    });

    // Customer segments
    const segments = await prisma.customer.groupBy({
      by: ['segment'],
      _count: true
    });

    const segmentDistribution = segments.map(s => ({
      name: s.segment,
      value: s._count,
      percentage: totalCustomers ? parseFloat(((s._count / totalCustomers) * 100).toFixed(1)) : 0
    }));

    // Returning rate calculation
    const customersWithMultipleOrders = await prisma.customer.findMany({
      where: {
        orders: {
          some: {}
        }
      },
      select: {
        _count: {
          select: { orders: true }
        }
      }
    });

    const returningCustomers = customersWithMultipleOrders.filter(c => c._count.orders > 1).length;
    const returningRate = totalCustomers ? ((returningCustomers / totalCustomers) * 100) : 0;

    // Average lifetime value
    const avgLifetimeValue = await prisma.customer.aggregate({
      _avg: { totalSpent: true }
    });

    // Customer growth (monthly)
    const monthlyGrowth = await prisma.customer.groupBy({
      by: ['createdAt'],
      _count: true,
      where: { createdAt: { gte: from, lte: to } } as any
    });

    const growthMap = new Map<string, { new: number, returning: number }>();
    monthlyGrowth.forEach(item => {
      const date = new Date(item.createdAt);
      const key = date.toLocaleString('default', { month: 'short' });
      const current = growthMap.get(key) || { new: 0, returning: 0 };
      growthMap.set(key, { ...current, new: current.new + item._count });
    });

    const customerGrowth = Array.from(growthMap.entries()).map(([month, data]) => ({
      month,
      new: data.new,
      returning: Math.floor(data.new * 0.68) // Approximate based on returning rate
    }));

    return {
      totalCustomers,
      newCustomers,
      returningRate,
      avgLifetimeValue: avgLifetimeValue._avg.totalSpent || 0,
      segmentDistribution,
      customerGrowthData: customerGrowth // Renamed for frontend compatibility
    };
  }

  async getInventory() {
    // Total inventory units
    const total = await prisma.product.aggregate({
      _sum: { stock: true }
    });
    // Low stock and out of stock counts
    const lowStock = await prisma.product.count({ where: { stock: { lt: 10 } } });
    const outOfStock = await prisma.product.count({ where: { stock: 0 } });
    // Calculate total inventory value (price * stock)
    const products = await prisma.product.findMany({ select: { price: true, stock: true, category: true } });
    const totalValue = products.reduce((sum, p) => sum + p.price * p.stock, 0);

    // Inventory by Category
    const inventoryByCategory = new Map<string, number>();
    products.forEach(p => {
      const current = inventoryByCategory.get(p.category) || 0;
      inventoryByCategory.set(p.category, current + p.stock);
    });
    const categoryData = Array.from(inventoryByCategory.entries()).map(([name, value]) => ({
      name,
      value
    }));

    // Inventory Turnover (Sales / Stock)
    // Get sales by category
    const salesByCategory = await prisma.orderItem.findMany({
      include: { product: true }
    });
    const salesMap = new Map<string, number>();
    salesByCategory.forEach(item => {
      const cat = item.product.category;
      salesMap.set(cat, (salesMap.get(cat) || 0) + item.quantity);
    });

    const inventoryTurnover = categoryData.map(cat => {
      const sales = salesMap.get(cat.name) || 0;
      const stock = cat.value || 1; // Avoid division by zero
      return {
        category: cat.name,
        turnover: parseFloat((sales / stock).toFixed(1))
      };
    });

    return {
      totalInventory: total._sum.stock || 0,
      totalValue,
      lowStock,
      outOfStock,
      categoryData,
      inventoryTurnover
    };
  }

  async getOrders(period: string) {
    const { from, to } = getDateRange(period);
    const ordersCount = await prisma.order.count({ where: { createdAt: { gte: from, lte: to } } });

    // Orders trend (daily/monthly)
    const orders = await prisma.order.findMany({
      where: { createdAt: { gte: from, lte: to } },
      select: { createdAt: true, status: true }
    });

    const trendMap = new Map<string, number>();
    orders.forEach(o => {
      const date = new Date(o.createdAt);
      const key = period === 'year' ? date.toLocaleString('default', { month: 'short' }) : date.toLocaleDateString();
      const current = trendMap.get(key) || 0;
      trendMap.set(key, current + 1);
    });
    const ordersTrend = Array.from(trendMap.entries()).map(([name, count]) => ({
      name,
      month: name,
      orders: count
    }));

    // Status Distribution
    const statusMap = new Map<string, number>();
    orders.forEach(o => {
      const current = statusMap.get(o.status) || 0;
      statusMap.set(o.status, current + 1);
    });
    const statusDistribution = Array.from(statusMap.entries()).map(([name, value]) => ({
      name,
      value
    }));

    // Hourly Orders
    const hourlyMap = new Array(24).fill(0);
    orders.forEach(order => {
      const hour = new Date(order.createdAt).getHours();
      hourlyMap[hour]++;
    });
    const hourlyOrders = hourlyMap.map((count, hour) => ({
      hour: `${hour}:00`,
      orders: count
    }));

    return {
      orders: ordersCount,
      salesData: ordersTrend, // Renamed/reused for frontend compatibility
      statusDistribution,
      hourlyOrders
    };
  }

  async getReturns(period: string) {
    const { from, to } = getDateRange(period);

    const returnsCount = await prisma.order.count({
      where: { createdAt: { gte: from, lte: to }, status: "RETURNED" }
    });

    // Return Reasons (Estimated distribution)
    const returnReasons = [
      { reason: 'Product Defect', count: Math.round(returnsCount * 0.38), percentage: 38 },
      { reason: 'Wrong Item Sent', count: Math.round(returnsCount * 0.25), percentage: 25 },
      { reason: 'Changed Mind', count: Math.round(returnsCount * 0.20), percentage: 20 },
      { reason: 'Size/Fit Issue', count: Math.round(returnsCount * 0.11), percentage: 11 },
      { reason: 'Other', count: Math.round(returnsCount * 0.06), percentage: 6 },
    ];

    // Return Rate by Category
    const returnedItems = await prisma.orderItem.findMany({
      where: { order: { status: "RETURNED", createdAt: { gte: from, lte: to } } },
      include: { product: true }
    });
    const returnsByCategory = new Map<string, number>();
    returnedItems.forEach(item => {
      const cat = item.product.category;
      returnsByCategory.set(cat, (returnsByCategory.get(cat) || 0) + 1);
    });

    const allSalesItems = await prisma.orderItem.findMany({
      where: { createdAt: { gte: from, lte: to } },
      include: { product: true }
    });
    const totalSalesByCategory = new Map<string, number>();
    allSalesItems.forEach(item => {
      const cat = item.product.category;
      totalSalesByCategory.set(cat, (totalSalesByCategory.get(cat) || 0) + 1);
    });

    const returnRateByCategory = Array.from(totalSalesByCategory.entries()).map(([cat, total]) => ({
      category: cat,
      rate: parseFloat(((returnsByCategory.get(cat) || 0) / total * 100).toFixed(1))
    }));

    // Monthly Return Trend
    const monthlyReturns = await prisma.order.groupBy({
      by: ['createdAt'],
      where: { status: "RETURNED", createdAt: { gte: from, lte: to } },
      _count: true
    });
    const monthlyReturnMap = new Map<string, number>();
    monthlyReturns.forEach(item => {
      const month = new Date(item.createdAt).toLocaleString('default', { month: 'short' });
      monthlyReturnMap.set(month, (monthlyReturnMap.get(month) || 0) + item._count);
    });
    const monthlyReturnTrend = Array.from(monthlyReturnMap.entries()).map(([month, returns]) => ({
      month,
      returns
    }));

    return {
      returns: returnsCount,
      returnReasons,
      returnRateByCategory,
      monthlyReturnTrend
    };
  }
}

export default new AnalyticsService();
