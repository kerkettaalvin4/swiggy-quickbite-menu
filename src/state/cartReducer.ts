import type { CartAction, CartState } from './cartTypes';

export const MAX_DISH_QUANTITY = 10;

export const initialCartState: CartState = {
  restaurantId: null,
  restaurantName: null,
  items: [],
};

function clearIfEmpty(state: CartState, items: CartState['items']): CartState {
  return items.length === 0
    ? initialCartState
    : { ...state, items };
}

export function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'hydrate':
      return action.cart;
    case 'add': {
      if (state.restaurantId !== null && state.restaurantId !== action.restaurantId) return state;
      const existing = state.items.find((item) => item.dish.id === action.dish.id);
      if (existing && existing.quantity >= MAX_DISH_QUANTITY) return state;
      const items = existing
        ? state.items.map((item) => item.dish.id === action.dish.id ? { ...item, quantity: item.quantity + 1 } : item)
        : [...state.items, { dish: action.dish, quantity: 1 }];
      return { restaurantId: action.restaurantId, restaurantName: action.restaurantName, items };
    }
    case 'replace':
      return { restaurantId: action.restaurantId, restaurantName: action.restaurantName, items: [{ dish: action.dish, quantity: 1 }] };
    case 'increase':
      return {
        ...state,
        items: state.items.map((item) => item.dish.id === action.dishId && item.quantity < MAX_DISH_QUANTITY
          ? { ...item, quantity: item.quantity + 1 }
          : item),
      };
    case 'decrease': {
      const items = state.items
        .map((item) => item.dish.id === action.dishId ? { ...item, quantity: item.quantity - 1 } : item)
        .filter((item) => item.quantity > 0);
      return clearIfEmpty(state, items);
    }
    case 'remove':
      return clearIfEmpty(state, state.items.filter((item) => item.dish.id !== action.dishId));
    case 'clear':
      return initialCartState;
  }
}
