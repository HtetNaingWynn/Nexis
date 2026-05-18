export interface ProductWithCategory {
  id: string;
  name: string;
  description: string;
  price: number;
  images: string[];
  categoryId: string;
  category: { id: string; name: string; slug: string };
  stock: number;
  rating: number;
  createdAt: Date;
}

export interface CartItemWithProduct {
  id: string;
  cartId: string;
  productId: string;
  quantity: number;
  product: {
    id: string;
    name: string;
    price: number;
    images: string[];
    stock: number;
  };
}

export interface OrderWithItems {
  id: string;
  userId: string;
  status: string;
  subtotal: number;
  shippingFee: number;
  total: number;
  address: string;
  phone: string;
  note: string;
  createdAt: Date;
  items: {
    id: string;
    quantity: number;
    price: number;
    product: { id: string; name: string; images: string[] };
  }[];
}
