import db from "#db/client";
import { Product } from "#types/db";

/** add a new product to the products table */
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

/** @return list of all products */
export async function getProducts(): Promise<Product[]> {
  const sql = `
  SELECT *
  FROM products
  `;
  const { rows: products } = await db.query(sql);
  return products;
}

/** @return product with the given id */
export async function getProductById(
  id: number | string,
): Promise<Product | undefined> {
  const sql = `
  SELECT *
  FROM products
  WHERE
    id = $1
  `;
  const {
    rows: [product],
  } = await db.query(sql, [id]);
  return product;
}
