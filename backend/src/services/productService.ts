// src/services/productService.ts
import prisma from "../config/prisma";

// Get all products
export const getAllProducts = async () => {
  return await prisma.product.findMany();
};

// Create new product
export const createProduct = async (data: any) => {
  return await prisma.product.create({ data });
};

// Delete product
export const deleteProduct = async (id: number) => {
  return await prisma.product.delete({ where: { id } });
};
