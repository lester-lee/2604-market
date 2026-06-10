export interface User {
  id: number;
  username: string;
  password: string;
}

export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
}

export interface Order {
  id: number;
  date: string | Date;
  note: string | null;
  user_id: number;
}

export interface OrderProduct {
  order_id: number;
  product_id: number;
  quantity: number;
}
