import { StatusBar } from 'expo-status-bar';
import AppNavigator from './src/navigation/AppNavigator';
import { CartProvider } from './src/state/CartContext';
import { FavouritesProvider } from './src/state/FavouritesContext';

export default function App() {
  return (
    <>
      <StatusBar style="auto" />
      <CartProvider>
        <FavouritesProvider>
          <AppNavigator />
        </FavouritesProvider>
      </CartProvider>
    </>
  );
}
