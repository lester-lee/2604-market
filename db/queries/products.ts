import db from "#db/client";
import { Product } from "#types/db";

/** Add a new product to the products table */
export async function createProduct(
  title: string,
  description: string,
  price: number | string,
): Promise<Product> {
  const sql = `
  INSERT INTO products
    (title, description, price)
  VALUES
    ($1, $2, $3)
  RETURNING *
  `;
  const {
    rows: [product],
  } = await db.query(sql, [title, description, price]);
  return product;
}
