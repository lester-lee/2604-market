import db from "#db/client";
import { Order } from "#types/db";

/** Add a new order to the orders table */
export async function createOrder(
  date: Date | string,
  userId: number | string,
  note?: string,
): Promise<Order> {
  const sql = `
  INSERT INTO orders
    (date, note, user_id)
  VALUES
    ($1, $2, $3)
  RETURNING *
  `;
  const {
    rows: [product],
  } = await db.query(sql, [date, note, userId]);
  return product;
}
