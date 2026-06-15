const express = require("express");
const router = express.Router();
const db = require("./db"); // Path to db config file

// POST /api/packing-list
router.post("/packing-list", async (req, res, next) => {
  try {
    // 1. Destructure fields from the request body
    const { orderId, productId, quantity } = req.body;

    // 2. Simple validation check
    if (!orderId || !productId || !quantity) {
      return res.status(400).json({
        error: "Missing required fields: orderId, productId, or quantity.",
      });
    }

    // 3. Database query execution
    const sql = `
      INSERT INTO orders_products
        (order_id, product_id, quantity)
      VALUES
        ($1, $2, $3)
      RETURNING *
    `;

    const {
      rows: [packingList],
    } = await db.query(sql, [orderId, productId, quantity]);

    // 4. Return successful 201 Created response
    return res.status(201).json({
      message: "Packing list entry created successfully",
      data: packingList,
    });
  } catch (error) {
    // 5. Pass database/runtime errors to central error handler
    next(error);
  }
});

module.exports = router;
