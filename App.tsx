import { StatusBar } from 'expo-status-bar';
import AppNavigator from './src/navigation/AppNavigator';
import { CartProvider } from './src/state/CartContext';
import { FavouritesProvider } from './src/state/FavouritesContext';
import { useCart } from './src/state/CartContext';
import { useFavourites } from './src/state/FavouritesContext';
import { ActivityIndicator, StyleSheet, View } from 'react-native';

function AppContent() {
  const { isReady: cartReady } = useCart();
  const { isReady: favouritesReady } = useFavourites();
  if (!cartReady || !favouritesReady) {
    return <View style={styles.loading}><ActivityIndicator size="large" color="#f26a21" /></View>;
  }
  return <AppNavigator />;
}

export default function App() {
  return (
    <>
      <StatusBar style="auto" />
      <CartProvider>
        <FavouritesProvider>
          <AppContent />
        </FavouritesProvider>
      </CartProvider>
    </>
  );
}

const styles = StyleSheet.create({ loading: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#fffaf6' } });
