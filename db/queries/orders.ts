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
    rows: [order],
  } = await db.query(sql, [date, note, userId]);
  return order;
}

/** @return list of all orders with the userId */
export async function getOrdersByUserId(
  userId: number | string,
): Promise<Order[]> {
  const sql = `
  SELECT *
  FROM orders
  WHERE
    user_id = $1
  `;
  const { rows: orders } = await db.query(sql, [userId]);
  return orders;
}

/** @return order with the given id */
export async function getOrderById(
  id: number | string,
): Promise<Order | undefined> {
  const sql = `
  SELECT *
  FROM orders
  WHERE
    id = $1
  `;
  const {
    rows: [order],
  } = await db.query(sql, [id]);
  return order;
}

/** @return list of all orders with the userId for the product */
export async function getOrdersByUserIdAndProductId(
  userId: number | string,
  productId: number | string,
): Promise<Order[]> {
  const sql = `
  SELECT orders.*
  FROM 
    orders
    JOIN orders_products ON orders.id = orders_products.order_id
  WHERE
    orders.user_id = $1
    AND orders_products.product_id = $2
  `;
  const { rows: orders } = await db.query(sql, [userId, productId]);
  return orders;
}
