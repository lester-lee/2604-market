import db from "#db/client";
import { OrderProduct } from "#types/db";

/** Add a new order to the orders table */
export async function createOrderProduct(
  orderId: number | string,
  productId: number | string,
  quantity: number | string,
): Promise<OrderProduct> {
  const sql = `
  INSERT INTO orders_products
    (order_id, product_id, quantity)
  VALUES
    ($1, $2, $3)
  RETURNING *
  `;
  const {
    rows: [product],
  } = await db.query(sql, [orderId, productId, quantity]);
  return product;
}
