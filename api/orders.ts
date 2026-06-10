import express from "express";
const router = express.Router();
export default router;

import requireUser from "#middleware/requireUser";
import {
  createOrder,
  getOrderById,
  getOrdersByUserId,
} from "#db/queries/orders";
import { createOrderProduct } from "#db/queries/orders_products";
import {
  getProductById,
  getProductsByUserIdAndOrderId,
} from "#db/queries/products";
import requireBody from "#middleware/requireBody";

router.use(requireUser);

// create a new order for the user
router.post("/", requireBody(["date"]), async (req, res) => {
  const { date, note } = req.body;
  const order = await createOrder(date, req.user!.id, note);
  res.status(201).send(order);
});

// get list of all orders by the user
router.get("/", async (req, res) => {
  const orders = await getOrdersByUserId(req.user!.id);
  res.send(orders);
});

// capture id URL param for product and add product with id to request
router.param("id", async (req, res, next, id) => {
  const order = await getOrderById(id);
  if (!order) return res.status(404).send("Order not found.");
  if (order.user_id !== req.user!.id)
    return res.status(403).send("User does not have permissions for order.");
  req.order = order;
  next();
});

// get a order by its ID
router.get("/:id", (req, res) => {
  res.send(req.order);
});

// add a product to the order
router.post(
  "/:id/products",
  requireBody(["productId", "quantity"]),
  async (req, res) => {
    const { productId, quantity } = req.body;
    const product = await getProductById(productId);
    if (!product)
      return res
        .status(400)
        .send("Product with given productId does not exist.");

    const orderProduct = await createOrderProduct(
      req.order!.id,
      product.id,
      quantity,
    );
    res.status(201).send(orderProduct);
  },
);

// get list of products in the order
router.get("/:id/products", async (req, res) => {
  const products = await getProductsByUserIdAndOrderId(
    req.user!.id,
    req.order!.id,
  );
  res.send(products);
});
