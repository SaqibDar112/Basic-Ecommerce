import { Request, Response } from "express";
import { createOrder, getAllOrders, deleteOrder } from "../services/orderService";
import { sendOrderEmail } from "../utils/mailer";

export const getOrders = async (req: Request, res: Response): Promise<void> => {
  try {
    const orders = await getAllOrders();
    res.json(orders);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const addOrder = async (req: Request, res: Response): Promise<void> => {
  try {
    const { customer, totalAmount, productIds } = req.body;
    const order = await createOrder({ customer, totalAmount, productIds });
    await sendOrderEmail(customer, order); // ✅ send confirmation email
    res.json(order);
  } catch (error: any) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
};

export const removeOrder = async (req: Request, res: Response): Promise<void> => {
  try {
    const id = parseInt(req.params.id);
    await deleteOrder(id);
    res.json({ message: "Order deleted" });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

