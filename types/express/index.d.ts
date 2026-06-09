/*
 * Changes to express types for project
 */

// coppied form from "#types/db" since importing directly dosn't work here
interface User {
  id: number;
  username: string;
  password: string;
}
interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
}

declare namespace Express {
  export interface Request {
    user?: User;
    product?: Product;
  }
}
