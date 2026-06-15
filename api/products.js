import express from "express";
import {
  getAllProducts,
  getProductById,
  getOrdersByProductForUser,
} from "#db/queries/products";
import requireUser from "#middleware/requireUser";

const router = express.Router();

router.get("/", async (req, res) => {
  const products = await getAllProducts();
  res.json(products);
});

router.get("/:id", async (req, res) => {
  const product = await getProductById(req.params.id);
  if (!product) return res.status(404).send("Product not found.");
  res.json(product);
});

router.get("/:id/orders", async (req, res) => {
  const product = await getProductById(req.params.id);
  if (!product) return res.status(404).send("Product not found.");
  if (!req.user) return res.status(401).send("Unauthorized.");
  const orders = await getOrdersByProductForUser(req.params.id, req.user.id);
  res.json(orders);
});

export default router;
