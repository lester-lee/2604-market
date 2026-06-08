import db from "#db/client";
import { createProduct } from "#db/queries/products";
import { createUser } from "#db/queries/users";
import { createOrder } from "#db/queries/orders";
import { createOrderProduct } from "#db/queries/orders_products";

await db.connect();
await seed();
await db.end();
console.log("🌱 Database seeded.");

async function seed() {
  for (let i = 0; i < 20; i++) {
    await createProduct("Product " + i, "description", 1.99);
  }

  await createUser("user", "password123");

  await createOrder("2026-06-01", 1, "Sample order");

  for (let i = 1; i <= 5; i++) {
    await createOrderProduct(1, i, 5);
  }
}
