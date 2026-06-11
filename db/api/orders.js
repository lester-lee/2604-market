import express from "express";
const router = express.Router();
export default router;

import { createOrder, getOrdersByUser, getOrderById } from "#db/queries/orders";
import {
  addProductToOrder,
  getProductsByOrderId,
} from "#db/queries/orders_products";
import { getProductById } from "#db/queries/products";
import requireUser from "#middleware/requireUser";
import requireBody from "#middleware/requireBody";

// Every route in this file requires a logged-in user
router.use(requireUser);

// POST /orders, create new order for logged-in user
// requireBody checks that date is in the request body
router.post("/", requireBody(["date"]), async (req, res) => {
  const { date, note } = req.body;
  const order = await createOrder(req.user.id, date, note);
  res.status(201).send(order);
});

// GET /orders, sends all orders belonging to the logged-in user
router.get("/", async (req, res) => {
  const orders = await getOrdersByUser(req.user.id);
  res.send(orders);
});

// router.param runs before any route that has :id
// Looks up the order and attaches it to req.order, or sends 404
router.param("id", async (req, res, next, id) => {
  const order = await getOrderById(id);
  if (!order) return res.status(404).send("Order not found.");
  req.order = order;
  next();
});

// GET /orders/:id, send specific order
// Sends 403 if the order belongs to a different user
router.get("/:id", (req, res) => {
  if (req.order.user_id !== req.user.id)
    return res.status(403).send("Forbidden.");
  res.send(req.order);
});

// POST /orders/:id/products adds a product to the order
// requireBody checks that productId and quantity are in the request body
// Sends 403 if the order belongs to a different user
// Sends 400 if the productId does not match a real product
router.post(
  "/:id/products",
  requireBody(["productId", "quantity"]),
  async (req, res) => {
    if (req.order.user_id !== req.user.id)
      return res.status(403).send("Forbidden.");

    const { productId, quantity } = req.body;
    const product = await getProductById(productId);
    if (!product) return res.status(400).send("Product not found.");

    const orderProduct = await addProductToOrder(
      req.order.id,
      productId,
      quantity,
    );
    res.status(201).send(orderProduct);
  },
);

// GET /orders/:id/products, send all products in the order
// Sends 403 if the order belongs to a different user
router.get("/:id/products", async (req, res) => {
  if (req.order.user_id !== req.user.id)
    return res.status(403).send("Forbidden.");
  const products = await getProductsByOrderId(req.order.id);
  res.send(products);
});
