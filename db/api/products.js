import express from "express";
const router = express.Router();
export default router;

import { getAllProducts, getProductById } from "#db/queries/products";
import { getOrdersByProductId } from "#db/queries/orders_products";
import requireUser from "#middleware/requireUser";

// GET /products but anyone can see all products
router.get("/", async (req, res) => {
  const products = await getAllProducts();
  res.send(products);
});

// router.param runs before any route that has :id
// Looks up the product and attaches it to req.product, or sends 404
router.param("id", async (req, res, next, id) => {
  const product = await getProductById(id);
  if (!product) return res.status(404).send("Product not found.");
  req.product = product;
  next();
});

// GET /products/:id, anyone can see a single product
router.get("/:id", (req, res) => {
  res.send(req.product);
});

// GET /products/:id/orders
// requireUser checks that req.user exists (set by getUserFromToken in app.js)
// Sends all of the logged-in user's orders that include this product
router.get("/:id/orders", requireUser, async (req, res) => {
  const orders = await getOrdersByProductId(req.product.id, req.user.id);
  res.send(orders);
});
