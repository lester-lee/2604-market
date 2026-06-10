import express from "express";
const router = express.Router();
export default router;

import { getProductById, getProducts } from "#db/queries/products";
import { getOrdersByUserIdAndProductId } from "#db/queries/orders";
import requireUser from "#middleware/requireUser";

// get list of all products
router.get("/", async (req, res) => {
  const products = await getProducts();
  res.send(products);
});

// capture id URL param for product and add product with id to request
router.param("id", async (req, res, next, id) => {
  const product = await getProductById(id);
  if (!product) return res.status(404).send("Product not found.");
  req.product = product;
  next();
});

// get a product by its ID
router.get("/:id", (req, res) => {
  res.send(req.product);
});

// get a list of orders for the product by the user
router.get("/:id/orders", requireUser, async (req, res) => {
  const orders = await getOrdersByUserIdAndProductId(
    req.user!.id,
    req.product!.id,
  );
  res.send(orders);
});
