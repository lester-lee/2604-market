import express from "express";
const router = express.Router();
export default router;

import requireUser from "#middleware/requireUser";
import { createOrder, getOrdersByUserId } from "#db/queries/orders";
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
