export interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  category: Category | string;
  images: string[];
  variants: ProductVariant[];
  sizes: string[];
  colors: string[];
  totalStock: number;
  tags: string[];
  isActive: boolean;
  averageRating: number;
  reviewCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface ProductVariant {
  size: string;
  color: string;
  stock: number;
  sku: string;
}

export interface Category {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  image?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Review {
  _id: string;
  product: string | Product;
  user: {
    _id: string;
    firstName?: string;
    lastName?: string;
  };
  rating: number;
  comment: string;
  isVerified: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Order {
  _id: string;
  user?: string;
  items: OrderItem[];
  totalAmount: number;
  shippingAddress: Address;
  status: OrderStatus;
  paymentIntentId?: string;
  trackingNumber?: string;
  createdAt: string;
  updatedAt: string;
}

export interface OrderItem {
  product: string;
  productName: string;
  productImage: string;
  size: string;
  color: string;
  quantity: number;
  price: number;
}

export interface Address {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

export enum OrderStatus {
  PENDING = 'pending',
  CONFIRMED = 'confirmed',
  SHIPPED = 'shipped',
  DELIVERED = 'delivered',
  CANCELLED = 'cancelled',
}
