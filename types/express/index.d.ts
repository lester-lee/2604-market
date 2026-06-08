// import type { User } from "#types/db";

// coppied form from "#types/db" since importing directly dosn't work here
interface User {
  id: number;
  username: string;
  password: string;
}

declare namespace Express {
  export interface Request {
    user?: User;
  }
}
