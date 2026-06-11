import express from "express";
const app = express();
export default app;

import morgan from "morgan";

import getUserFromToken from "#middleware/getUserFromToken";
import usersRouter from "#api/users";
import productsRouter from "#api/products";
import ordersRouter from "#api/orders";

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));

// attaches req.user if a valid token is provided
app.use(getUserFromToken);

app.use("/users", usersRouter);
app.use("/products", productsRouter);
app.use("/orders", ordersRouter);

// Handle Postgres errors with clean messages
app.use((err, req, res, next) => {
  switch (err.code) {
    case "22P02":
      return res.status(400).send(err.message);
    case "23505":
    case "23503":
      return res.status(400).send(err.detail);
    default:
      next(err);
  }
});

// Catch-all error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).send("Sorry! Something went wrong.");
});
