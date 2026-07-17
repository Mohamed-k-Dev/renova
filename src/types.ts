export type ActiveTab = 'home' | 'stem-kit' | 'catalog' | 'dashboard' | 'checkout';

export type OrderStatus = 'pending' | 'delivered' | 'rejected' | 'Completed' | 'Processing' | 'Cancelled';

export interface Order {
  id: string;
  fullName: string;
  phone: string;
  email?: string;
  address: string;
  city: string;
  notes?: string;
  items: CartItem[];
  subtotal: number;
  status: OrderStatus;
  date: string;
}

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  configuration: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  discount?: string;
  description: string;
  image: string;
  category: string;
  rating?: number;
  reviewsCount?: number;
  status?: string;
  materials?: string[];
  specs?: Record<string, string>;
  isNew?: boolean;
  tag?: string;
  gallery?: string[];
}
