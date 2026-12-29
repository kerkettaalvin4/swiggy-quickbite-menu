import type { CartItem, CartState } from './cartTypes';
import { initialCartState, MAX_DISH_QUANTITY } from './cartReducer';
import { restaurants } from '../data/restaurants';

export const CART_STORAGE_KEY = 'quickbite.cart.v1';
export const FAVOURITES_STORAGE_KEY = 'quickbite.favourites.v1';

/** Restore a cart using the bundled menu as the trusted source for dish details. */
export function parseStoredCart(raw: string | null): CartState {
  if (!raw) return initialCartState;
  try {
    const value: unknown = JSON.parse(raw);
    if (!value || typeof value !== 'object') return initialCartState;
    const record = value as Record<string, unknown>;
    if (typeof record.restaurantId !== 'string' || !Array.isArray(record.items)) return initialCartState;
    const restaurant = restaurants.find((item) => item.id === record.restaurantId);
    if (!restaurant) return initialCartState;

    const items: CartItem[] = record.items.flatMap((entry): CartItem[] => {
      if (!entry || typeof entry !== 'object') return [];
      const item = entry as Record<string, unknown>;
      if (typeof item.dishId !== 'string' || typeof item.quantity !== 'number'
        || !Number.isInteger(item.quantity) || item.quantity < 1 || item.quantity > MAX_DISH_QUANTITY) return [];
      const dish = restaurant.dishes.find((candidate) => candidate.id === item.dishId);
      return dish ? [{ dish, quantity: item.quantity }] : [];
    });

    return items.length > 0
      ? { restaurantId: restaurant.id, restaurantName: restaurant.name, items }
      : initialCartState;
  } catch {
    return initialCartState;
  }
}

export function serializeCart(cart: CartState) {
  return JSON.stringify({
    restaurantId: cart.restaurantId,
    restaurantName: cart.restaurantName,
    items: cart.items.map(({ dish, quantity }) => ({ dishId: dish.id, quantity })),
  });
}

export function parseStoredFavourites(raw: string | null): string[] {
  if (!raw) return [];
  try {
    const value: unknown = JSON.parse(raw);
    if (!Array.isArray(value)) return [];
    const knownIds = new Set(restaurants.map((restaurant) => restaurant.id));
    return [...new Set(value.filter((id): id is string => typeof id === 'string' && knownIds.has(id)))];
  } catch {
    return [];
  }
}
