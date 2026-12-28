import { FlatList, StyleSheet, Text, View } from 'react-native';
import RestaurantCard from '../components/RestaurantCard';
import { restaurants } from '../data/restaurants';
import { useFavourites } from '../state/FavouritesContext';
import type { Restaurant } from '../types/menu';

export default function FavouritesScreen({ onOpenRestaurant }: { onOpenRestaurant: (restaurant: Restaurant) => void }) {
  const { favouriteIds } = useFavourites();
  const savedRestaurants = favouriteIds
    .map((id) => restaurants.find((restaurant) => restaurant.id === id))
    .filter((restaurant): restaurant is Restaurant => restaurant !== undefined);

  if (savedRestaurants.length === 0) {
    return (
      <View style={styles.empty}>
        <Text style={styles.heart}>♡</Text>
        <Text style={styles.title}>No favourites yet</Text>
        <Text style={styles.subtitle}>Tap the heart on a restaurant to save it here.</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={savedRestaurants}
      keyExtractor={(restaurant) => restaurant.id}
      renderItem={({ item }) => <RestaurantCard restaurant={item} onPress={() => onOpenRestaurant(item)} />}
      contentContainerStyle={styles.list}
      ListHeaderComponent={<Text style={styles.heading}>Your saved places</Text>}
    />
  );
}

const styles = StyleSheet.create({
  list: { padding: 16, paddingBottom: 24, backgroundColor: '#fffaf6', flexGrow: 1 },
  heading: { color: '#292321', fontSize: 22, fontWeight: '700', marginBottom: 18 },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 28, backgroundColor: '#fffaf6' },
  heart: { color: '#e94e4e', fontSize: 48, marginBottom: 10 },
  title: { color: '#292321', fontSize: 21, fontWeight: '700' },
  subtitle: { color: '#68615d', fontSize: 15, textAlign: 'center', marginTop: 8, lineHeight: 21 },
});
