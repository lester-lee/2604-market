import db from "#db/client";
import { faker } from "@faker-js/faker";
import { createProduct } from "#db/queries/products";
import { createUser } from "#db/queries/users";
import { createOrder } from "#db/queries/orders";
import { createOrderProduct } from "#db/queries/order_products";

await db.connect();
await seed();
await db.end();
console.log("🌱 Database seeded successfully!");

async function seed() {
  const seededProducts = [];

  // 1. Seed 12 products and save their real database IDs
  for (let i = 0; i < 12; i++) {
    const product = await createProduct({
      title: faker.commerce.productName(),
      description: faker.commerce.productDescription(),
      price: faker.commerce.price({ min: 10, max: 200, dec: 2 }),
    });
    seededProducts.push(product);
  }

  // 2. Seed 1 user with 1 order of 6 distinct products
  const user = await createUser({
    username: faker.internet.username(),
    password: faker.internet.password(),
  });

  const order = await createOrder({
    date: faker.date.recent({ days: 30 }),
    note: faker.lorem.sentence(),
    user_id: user.id,
  });

  // 3. Link 6 distinct products using the actual database IDs
  for (let j = 0; j < 6; j++) {
    await createOrderProduct({
      orderId: order.id,
      productId: seededProducts[j].id,
      quantity: faker.number.int({ min: 1, max: 10 }),
    });
  }
}
