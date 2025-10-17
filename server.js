const express = require("express");
const app = express();

app.use(express.json()); // to parse JSON bodies

// --- PRODUCTS ---
let products = [
  { id: 1, name: "Wireless Mouse", price: 799, stock: 34 },
  { id: 2, name: "Bluetooth Headphones", price: 2499, stock: 12 },
];

// --- ORDERS ---
let orders = [];

// 1️⃣ Get all products
app.get("/products", (req, res) => {
  res.json({ products });
});

// 2️⃣ Create new order
app.post("/orders", (req, res) => {
  const newOrder = {
    order_id: orders.length + 1,
    ...req.body,
    status: "Pending",
  };
  orders.push(newOrder);
  res.json({
    message: "Order successfully created",
    order: newOrder,
  });
});

// 3️⃣ Get order details
app.get("/orders/:id", (req, res) => {
  const order = orders.find(o => o.order_id == req.params.id);
  if (!order) return res.status(404).json({ message: "Order not found" });
  res.json(order);
});

// 4️⃣ Update an order
app.put("/orders/:id", (req, res) => {
  const order = orders.find(o => o.order_id == req.params.id);
  if (!order) return res.status(404).json({ message: "Order not found" });

  Object.assign(order, req.body);
  res.json({ message: "Order updated successfully", order });
});

// 5️⃣ Track order status
app.get("/orders/:id/status", (req, res) => {
  const order = orders.find(o => o.order_id == req.params.id);
  if (!order) return res.status(404).json({ message: "Order not found" });
  res.json({ order_id: order.order_id, status: order.status });
});

// --- Start Server ---
const PORT = 3000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
