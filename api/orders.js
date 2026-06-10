import express from "express";
const router = express.Router();
export default router;

import requireBody from "#middleware/requireBody";
import requireUser from "#middleware/requireUser";
import {
  createOrder,
  getOrderById,
  getOrdersByProductId,
  getOrdersByUserId,
} from "#db/queries/orders";
import { createLineItem } from "#db/queries/orders_products";
import { getProductById, getProductsByOrderId } from "#db/queries/products";

router.use(requireUser);

router.post("/", requireBody(["date"]), async (req, res) => {
  const { date, note } = req.body;
  const order = await createOrder(date, note, req.user.id);
  res.status(201).send(order);
});

router.get("/", async (req, res) => {
  const orders = await getOrdersByUserId(req.user.id);
  res.send(orders);
});

router.param("id", async (req, res, next, id) => {
  const order = await getOrderById(id);
  if (!order) return res.status(404).send("Order not found.");
  req.order = order;
  next();
});

router.get("/:id", (req, res) => {
  if (req.user.id !== req.order.user_id) res.status(403).send("Forbidden");
  res.send(req.order);
});

router.post(
  "/:id/products",
  requireBody(["productId", "quantity"]),
  async (req, res) => {
    const { productId, quantity } = req.body;
    const product = await getProductById(productId);
    if (!product) return res.status(400).send("Product not found");

    const newLineItem = await createLineItem(req.order.id, productId, quantity);
    res.status(201).send(newLineItem);
  },
);

router.get("/:id/products", async (req, res) => {
  const products = await getProductsByOrderId(req.order.id);
  res.send(products);
});

//🔒 GET /orders/:id/products
//sends 404 if the order does not exist
//sends 403 if the logged-in user is not the user who made the order
//sends the array of products in the order
