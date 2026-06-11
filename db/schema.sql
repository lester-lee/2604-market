-- Drop tables we can start fresh
-- Order matters! 
DROP TABLE IF EXISTS orders_products;
DROP TABLE IF EXISTS orders;
DROP TABLE IF EXISTS products;
DROP TABLE IF EXISTS users;
 
-- Create the users table
-- Each user has an id, a unique username, and a password
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  username TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL
);
 
-- Create products table
-- Each product has id, title, description, and price
CREATE TABLE products (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  price DECIMAL NOT NULL
);
 
-- Create the orders table
-- Order belongs to user (user_id links to users.id)
-- If user deleted, their orders are deleted too w/ cascade
CREATE TABLE orders (
  id SERIAL PRIMARY KEY,
  date DATE NOT NULL,
  note TEXT,
  user_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE
);
 
-- Create join table between orders and products
-- This tracks which products are in which order, and how many.
-- PK is a combo of order_id + product_id 
-- If order or product is deleted, this record is delete cascade.
CREATE TABLE orders_products (
  order_id INT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id INT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  quantity INT NOT NULL,
  PRIMARY KEY (order_id, product_id)
);
