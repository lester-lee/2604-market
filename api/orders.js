import express from "express";
import { createOrder, getOrdersByUser, getOrderById } from "#db/queries/orders";
import {
  createOrderProduct,
  getProductsByOrder,
} from "#db/queries/order_products";
import { getProductById } from "#db/queries/products";
import requireUser from "#middleware/requireUser";
import requireBody from "#middleware/requireBody";

const router = express.Router();

router.use(requireUser);

router.post("/", requireBody(["date"]), async (req, res) => {
  const { date, note } = req.body;
  const order = await createOrder({ date, note, user_id: req.user.id });
  res.status(201).json(order);
});

router.get("/", async (req, res) => {
  const orders = await getOrdersByUser(req.user.id);
  res.json(orders);
});

router.get("/:id", async (req, res) => {
  const order = await getOrderById(req.params.id);
  if (!order) return res.status(404).send("Order not found.");
  if (order.user_id !== req.user.id) return res.status(403).send("Forbidden.");
  res.json(order);
});

router.post(
  "/:id/products",
  requireBody(["productId", "quantity"]),
  async (req, res) => {
    const order = await getOrderById(req.params.id);
    if (!order) return res.status(404).send("Order not found.");
    if (order.user_id !== req.user.id)
      return res.status(403).send("Forbidden.");
    const { productId, quantity } = req.body;
    const product = await getProductById(productId);
    if (!product) return res.status(400).send("Product not found.");
    const orderProduct = await createOrderProduct({
      orderId: order.id,
      productId,
      quantity,
    });
    res.status(201).json(orderProduct);
  },
);

router.get("/:id/products", async (req, res) => {
  const order = await getOrderById(req.params.id);
  if (!order) return res.status(404).send("Order not found.");
  if (order.user_id !== req.user.id) return res.status(403).send("Forbidden.");
  const products = await getProductsByOrder(order.id);
  res.json(products);
});

export default router;
