import express from "express";
const router = express.Router();
export default router;

import { getProductById, getProducts } from "#db/queries/products";

// get list of all products
router.get("/", async (req, res) => {
  const products = await getProducts();
  res.send(products);
});

// capture id URL param for product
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
