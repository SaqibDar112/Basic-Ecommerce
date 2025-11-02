// src/services/orderService.ts
import prisma from "../config/prisma";

// Fetch all orders
export const getAllOrders = async () => {
  return await prisma.order.findMany({
    select: {
      id: true,
      customer: true,
      totalAmount: true,
      products: true,
    },
  });
};

// Create a new order
export const createOrder = async (data: any) => {
  const { customer, totalAmount, productIds } = data;

  // Validation
   if (!Array.isArray(productIds) || productIds.length === 0) {
    throw new Error("productIds must be a non-empty array of product IDs");
   }

  // Create the order and connect existing products by ID
  const order = await prisma.order.create({
    data: {
      customer,
      totalAmount,
      products: {
        connect: productIds.map((id: number) => ({ id })),
      },
    },
    include: { products: true }, // to see linked products in response
  });

  return order;
};

// Delete an order
export const deleteOrder = async (id: number) => {
  return await prisma.order.delete({ where: { id } });
};
