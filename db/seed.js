import db from "#db/client";
import { createUser } from "#db/queries/users";
import { createProduct } from "#db/queries/products";
import { createOrder } from "#db/queries/orders";
import { addProductToOrder } from "#db/queries/orders_products";

await db.connect();
await seed();
await db.end();
console.log("🌱 Database seeded.");

async function seed() {
  // Create the 10 products
  for (let i = 1; i <= 10; i++) {
    await createProduct(
      "Product " + i,
      "Description for product " + i,
      i * 9.99,
    );
  }
  // Create 1 user with at least 5 distinct products
  const user = await createUser("user", "password");
  const order = await createOrder(user.id, "2024-03-15", "Home office upgrade");
  for (let i = 1; i <= 5; i++) {
    await addProductToOrder(order.id, i, 1);
  }
}
