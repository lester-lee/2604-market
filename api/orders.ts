import express from "express";
const router = express.Router();
export default router;

import requireUser from "#middleware/requireUser";
import {
  createOrder,
  getOrderById,
  getOrdersByUserId,
} from "#db/queries/orders";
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
