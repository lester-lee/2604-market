import db from "#db/client";
import { faker } from "@faker-js/faker";

import { createUser } from "#db/queries/users";
import { createOrder } from "#db/queries/orders";

await db.connect();
await seed();
await db.end();
console.log("🌱 Database seeded.");

async function seed() {
  for (let i = 0; i < 4; i++) {
    const randomUsername = faker.internet.username();
    const randomPassword = faker.internet.password();
    const user = await createUser(randomUsername, randomPassword);
    for (let j = 0; j < 2; j++) {
      const randomDate = faker.date.recent({ days: 10 });
      const randomNote = faker.commerce.productAdjective();
      const order = await createOrder(randomDate, randomNote, user.id);
      for (let k = 0; k < 7; k++) {
        //create product: title, description, price
        //create orders_products entry
      }
    }
  }
}
