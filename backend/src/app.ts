import express from "express";
import cors from "cors";
import productRoutes from "./routes/productRoutes";
import orderRoutes from "./routes/orderRoutes"; // 👈 add this

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend running ✅");
});

app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes); 
export default app;
