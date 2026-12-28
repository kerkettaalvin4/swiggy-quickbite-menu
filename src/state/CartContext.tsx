import { createContext, useContext, useMemo, useReducer, type ReactNode } from 'react';
import { Alert } from 'react-native';
import type { Dish } from '../types/menu';
import { cartReducer, initialCartState, MAX_DISH_QUANTITY } from './cartReducer';
import type { CartState } from './cartTypes';

interface CartContextValue {
  cart: CartState;
  itemCount: number;
  addDish: (restaurantId: string, restaurantName: string, dish: Dish) => void;
  increase: (dishId: string) => void;
  decrease: (dishId: string) => void;
  remove: (dishId: string) => void;
  clear: () => void;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, dispatch] = useReducer(cartReducer, initialCartState);

  const value = useMemo<CartContextValue>(() => ({
    cart,
    itemCount: cart.items.reduce((sum, item) => sum + item.quantity, 0),
    addDish: (restaurantId, restaurantName, dish) => {
      if (cart.restaurantId && cart.restaurantId !== restaurantId) {
        Alert.alert(
          'Replace your cart?',
          `Your cart has items from ${cart.restaurantName}. Add this dish from ${restaurantName} instead?`,
          [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Replace', style: 'destructive', onPress: () => dispatch({ type: 'replace', restaurantId, restaurantName, dish }) },
          ],
        );
        return;
      }

      const existing = cart.items.find((item) => item.dish.id === dish.id);
      if (existing && existing.quantity >= MAX_DISH_QUANTITY) {
        Alert.alert('Maximum quantity reached', `You can add up to ${MAX_DISH_QUANTITY} of this dish.`);
        return;
      }
      dispatch({ type: 'add', restaurantId, restaurantName, dish });
    },
    increase: (dishId) => {
      const item = cart.items.find((cartItem) => cartItem.dish.id === dishId);
      if (item && item.quantity >= MAX_DISH_QUANTITY) {
        Alert.alert('Maximum quantity reached', `You can add up to ${MAX_DISH_QUANTITY} of this dish.`);
        return;
      }
      dispatch({ type: 'increase', dishId });
    },
    decrease: (dishId) => dispatch({ type: 'decrease', dishId }),
    remove: (dishId) => dispatch({ type: 'remove', dishId }),
    clear: () => dispatch({ type: 'clear' }),
  }), [cart]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used inside CartProvider');
  return context;
}
