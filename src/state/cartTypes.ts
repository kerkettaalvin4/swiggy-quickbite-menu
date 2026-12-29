import type { Dish } from '../types/menu';

export interface CartItem {
  dish: Dish;
  quantity: number;
}

export interface CartState {
  restaurantId: string | null;
  restaurantName: string | null;
  items: CartItem[];
}

export type CartAction =
  | { type: 'add'; restaurantId: string; restaurantName: string; dish: Dish }
  | { type: 'increase'; dishId: string }
  | { type: 'decrease'; dishId: string }
  | { type: 'remove'; dishId: string }
  | { type: 'clear' }
  | { type: 'replace'; restaurantId: string; restaurantName: string; dish: Dish }
  | { type: 'hydrate'; cart: CartState };

export interface Bill {
  itemTotalPaise: number;
  deliveryFeePaise: number;
  gstPaise: number;
  toPayPaise: number;
}
