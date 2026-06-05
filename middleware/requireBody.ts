import type { RequestHandler } from "express";

/** Checks if the request body contains the required fields */
export default function requireBody(fields: string[]): RequestHandler {
  return (req, res, next) => {
    if (!req.body) return res.status(400).send("Request body is required.");

    const missing = fields.filter((field) => !(field in req.body));
    if (missing.length > 0)
      return res.status(400).send(`Missing fields: ${missing.join(", ")}`);

    next();
  };
}
