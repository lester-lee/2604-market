import { hash, compare } from "bcrypt-ts";
import db from "#db/client";
import { User } from "#types/db";

/** Add a new user to the users table */
export async function createUser(
  username: string,
  password: string,
): Promise<User> {
  const sql = `
  INSERT INTO users
    (username, password)
  VALUES
    ($1, $2)
  RETURNING *
  `;
  const hashedPassword = await hash(password, 10);
  const {
    rows: [user],
  } = await db.query(sql, [username, hashedPassword]);
  return user;
}

/** @return the user if the correct username and password are provied, otherwies null */
export async function getUserByUsernameAndPassword(
  username: string,
  password: string,
): Promise<User | null> {
  const sql = `
  SELECT *
  FROM users
  WHERE username = $1
  `;
  const {
    rows: [user],
  } = await db.query(sql, [username]);
  if (!user) return null;

  const isValid = await compare(password, user.password);
  if (!isValid) return null;

  return user;
}

/** @return the user for the given ID */
export async function getUserById(id: number): Promise<User | undefined> {
  const sql = `
  SELECT *
  FROM users
  WHERE id = $1
  `;
  const {
    rows: [user],
  } = await db.query(sql, [id]);
  return user;
}
