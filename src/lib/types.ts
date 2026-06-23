export type Category = { id: string; name: string };

export type Product = {
  id: string;
  name: string;
  description: string | null;
  price: number;
  image: string | null;
  categoryId: string;
  inStock: boolean;
  category: { name: string };
};

export type Order = {
  id: string;
  firstName: string;
  lastName: string;
  phone: string;
  address: string;
  city: string;
  notes: string | null;
  subtotal: number;
  deliveryFee: number;
  total: number;
  status: string;
  createdAt: string;
  items: {
    quantity: number;
    price: number;
    product: { name: string };
  }[];
};

export type ProductFormData = {
  name: string;
  description: string;
  price: string;
  image: string;
  categoryId: string;
  inStock: boolean;
};

export const EMPTY_PRODUCT_FORM: ProductFormData = {
  name: "",
  description: "",
  price: "",
  image: "",
  categoryId: "",
  inStock: true,
};
