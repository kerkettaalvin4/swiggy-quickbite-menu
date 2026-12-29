import { createContext, useContext, useEffect, useMemo, useReducer, useState, type ReactNode } from 'react';
import { Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Dish } from '../types/menu';
import { cartReducer, initialCartState, MAX_DISH_QUANTITY } from './cartReducer';
import type { CartState } from './cartTypes';
import { CART_STORAGE_KEY, parseStoredCart, serializeCart } from './storage';

interface CartContextValue {
  cart: CartState;
  itemCount: number;
  isReady: boolean;
  addDish: (restaurantId: string, restaurantName: string, dish: Dish) => void;
  increase: (dishId: string) => void;
  decrease: (dishId: string) => void;
  remove: (dishId: string) => void;
  clear: () => void;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, dispatch] = useReducer(cartReducer, initialCartState);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let active = true;
    AsyncStorage.getItem(CART_STORAGE_KEY)
      .then((raw) => {
        if (active) dispatch({ type: 'hydrate', cart: parseStoredCart(raw) });
      })
      .catch(() => {
        if (active) dispatch({ type: 'hydrate', cart: initialCartState });
      })
      .finally(() => {
        if (active) setHydrated(true);
      });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    AsyncStorage.setItem(CART_STORAGE_KEY, serializeCart(cart)).catch(() => undefined);
  }, [cart, hydrated]);

  const value = useMemo<CartContextValue>(() => ({
    cart,
    itemCount: cart.items.reduce((sum, item) => sum + item.quantity, 0),
    isReady: hydrated,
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
  }), [cart, hydrated]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used inside CartProvider');
  return context;
}
