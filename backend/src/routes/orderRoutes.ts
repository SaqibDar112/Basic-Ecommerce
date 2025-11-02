// src/routes/orderRoutes.ts
import express from "express";
import {
  getOrders,
  removeOrder,
  addOrder,
} from "../controllers/orderController";

const router = express.Router();

router.get("/", getOrders);
router.post("/", addOrder);
router.delete("/:id", removeOrder);

export default router;
