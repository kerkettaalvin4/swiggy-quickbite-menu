import { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import RestaurantCard from '../components/RestaurantCard';
import { restaurants as bundledRestaurants } from '../data/restaurants';
import type { Restaurant } from '../types/menu';

interface HomeScreenProps {
  onOpenRestaurant: (restaurant: Restaurant) => void;
}

export default function HomeScreen({ onOpenRestaurant }: HomeScreenProps) {
  const [items, setItems] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  const loadRestaurants = useCallback(() => {
    setLoading(true);
    setHasError(false);
    try {
      // Data is bundled with the app, so it is available without a server.
      setItems(bundledRestaurants);
    } catch {
      setHasError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadRestaurants();
  }, [loadRestaurants]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#f26a21" />
        <Text style={styles.statusText}>Finding tasty places nearby…</Text>
      </View>
    );
  }

  if (hasError) {
    return (
      <View style={styles.center}>
        <Text style={styles.statusTitle}>We couldn’t load restaurants</Text>
        <Text style={styles.statusText}>Please try again.</Text>
        <Pressable accessibilityRole="button" onPress={loadRestaurants} style={styles.retryButton}>
          <Text style={styles.retryText}>Retry</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <FlatList
      data={items}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <RestaurantCard restaurant={item} onPress={() => onOpenRestaurant(item)} />}
      contentContainerStyle={styles.list}
      showsVerticalScrollIndicator={false}
      ListHeaderComponent={
        <View style={styles.intro}>
          <Text style={styles.heading}>Good food, good mood</Text>
          <Text style={styles.subheading}>Pick a place and explore the menu.</Text>
        </View>
      }
      ListEmptyComponent={
        <View style={styles.center}>
          <Text style={styles.statusTitle}>No restaurants yet</Text>
          <Text style={styles.statusText}>Check back soon for tasty options.</Text>
        </View>
      }
    />
  );
}

const styles = StyleSheet.create({
  list: { paddingHorizontal: 16, paddingTop: 18, paddingBottom: 24, backgroundColor: '#fffaf6' },
  intro: { marginBottom: 18 },
  heading: { fontSize: 23, fontWeight: '700', color: '#292321' },
  subheading: { fontSize: 14, color: '#68615d', marginTop: 5 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, backgroundColor: '#fffaf6' },
  statusTitle: { color: '#292321', fontSize: 19, fontWeight: '700', textAlign: 'center' },
  statusText: { color: '#68615d', fontSize: 15, textAlign: 'center', marginTop: 9 },
  retryButton: { backgroundColor: '#f26a21', paddingHorizontal: 24, paddingVertical: 12, borderRadius: 12, marginTop: 18 },
  retryText: { color: '#ffffff', fontWeight: '700', fontSize: 15 },
});
