import jwt from "jsonwebtoken";

interface JwtPayload {
  id: number;
}

const SECRET = process.env.JWT_SECRET ?? "FallBackSecretThatIs32Characters";

/** Creates a token with the given payload */
export function createToken(payload: string | Buffer | object) {
  return jwt.sign(payload, SECRET, { expiresIn: "7d" });
}

/** Extracts the payload from a token */
export function verifyToken(token: string): JwtPayload {
  const decoded = jwt.verify(token, SECRET) as JwtPayload;
  return decoded;
}
