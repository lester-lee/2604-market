import db from "#db/client";

export async function createOrderProduct({ orderId, productId, quantity }) {
  const sql = `
    INSERT INTO orders_products
      (order_id, product_id, quantity)
    VALUES
      ($1, $2, $3)
    RETURNING *
  `;
  const {
    rows: [orderProduct],
  } = await db.query(sql, [orderId, productId, quantity]);
  return orderProduct;
}

export async function getProductsByOrder(orderId) {
  const sql = `
    SELECT p.* FROM products p
    JOIN orders_products op ON op.product_id = p.id
    WHERE op.order_id = $1
  `;
  const { rows } = await db.query(sql, [orderId]);
  return rows;
}
