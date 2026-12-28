import { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import RestaurantCard from '../components/RestaurantCard';
import { restaurants as bundledRestaurants } from '../data/restaurants';
import { useDebouncedValue } from '../hooks/useDebouncedValue';
import type { Restaurant } from '../types/menu';
import ViewCartBar from '../components/ViewCartBar';

interface HomeScreenProps {
  onOpenRestaurant: (restaurant: Restaurant) => void;
  onViewCart: () => void;
}

export default function HomeScreen({ onOpenRestaurant, onViewCart }: HomeScreenProps) {
  const [items, setItems] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [vegFilter, setVegFilter] = useState<'all' | 'veg' | 'nonVeg'>('all');
  const [ratingOnly, setRatingOnly] = useState(false);
  const searchQuery = useDebouncedValue(searchText.trim().toLocaleLowerCase(), 300);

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

  const filteredItems = items.filter((restaurant) => {
    const matchingDishes = restaurant.dishes.filter((dish) =>
      searchQuery.length === 0 || dish.name.toLocaleLowerCase().includes(searchQuery),
    );
    const matchesSearch = searchQuery.length === 0
      || restaurant.name.toLocaleLowerCase().includes(searchQuery)
      || restaurant.dishes.some((dish) => dish.name.toLocaleLowerCase().includes(searchQuery));
    const dishesForDietFilter = searchQuery.length > 0 ? matchingDishes : restaurant.dishes;
    const matchesDiet = vegFilter === 'all'
      || dishesForDietFilter.some((dish) => vegFilter === 'veg' ? dish.isVeg : !dish.isVeg);

    return matchesSearch && matchesDiet && (!ratingOnly || restaurant.rating >= 4.0);
  });

  const clearFilters = () => {
    setSearchText('');
    setVegFilter('all');
    setRatingOnly(false);
  };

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
    <View style={styles.screen}>
    <FlatList
      keyExtractor={(item) => item.id}
      data={filteredItems}
      renderItem={({ item }) => <RestaurantCard restaurant={item} onPress={() => onOpenRestaurant(item)} />}
      contentContainerStyle={styles.list}
      showsVerticalScrollIndicator={false}
      ListHeaderComponent={
        <View style={styles.intro}>
          <Text style={styles.heading}>Good food, good mood</Text>
          <Text style={styles.subheading}>Pick a place and explore the menu.</Text>
          <TextInput
            accessibilityLabel="Search restaurants and dishes"
            placeholder="Search restaurants or dishes"
            placeholderTextColor="#827a75"
            value={searchText}
            onChangeText={setSearchText}
            style={styles.searchInput}
            returnKeyType="search"
            clearButtonMode="while-editing"
          />
          <View style={styles.filterRow}>
            <FilterChip label="Veg" selected={vegFilter === 'veg'} onPress={() => setVegFilter(vegFilter === 'veg' ? 'all' : 'veg')} />
            <FilterChip label="Non-Veg" selected={vegFilter === 'nonVeg'} onPress={() => setVegFilter(vegFilter === 'nonVeg' ? 'all' : 'nonVeg')} />
            <FilterChip label="Rating 4.0+" selected={ratingOnly} onPress={() => setRatingOnly(!ratingOnly)} />
          </View>
          {(searchText.length > 0 || vegFilter !== 'all' || ratingOnly) ? (
            <Pressable accessibilityRole="button" onPress={clearFilters} style={styles.clearButton}>
              <Text style={styles.clearText}>Clear filters</Text>
            </Pressable>
          ) : null}
        </View>
      }
      ListEmptyComponent={
        <View style={styles.center}>
          <Text style={styles.statusTitle}>{items.length === 0 ? 'No restaurants yet' : 'No results found'}</Text>
          <Text style={styles.statusText}>{items.length === 0 ? 'Check back soon for tasty options.' : 'Try another search or clear your filters.'}</Text>
        </View>
      }
    />
    <ViewCartBar onPress={onViewCart} />
    </View>
  );
}

function FilterChip({ label, selected, onPress }: { label: string; selected: boolean; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={onPress}
      style={[styles.filterChip, selected && styles.filterChipSelected]}
    >
      <Text style={[styles.filterText, selected && styles.filterTextSelected]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#fffaf6' },
  list: { paddingHorizontal: 16, paddingTop: 18, paddingBottom: 100, backgroundColor: '#fffaf6' },
  intro: { marginBottom: 18 },
  heading: { fontSize: 23, fontWeight: '700', color: '#292321' },
  subheading: { fontSize: 14, color: '#68615d', marginTop: 5 },
  searchInput: { height: 48, marginTop: 18, borderRadius: 13, borderWidth: 1, borderColor: '#e4d8d0', backgroundColor: '#ffffff', paddingHorizontal: 14, color: '#292321', fontSize: 15 },
  filterRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 12 },
  filterChip: { borderWidth: 1, borderColor: '#ded6d0', borderRadius: 20, paddingVertical: 8, paddingHorizontal: 13, backgroundColor: '#ffffff' },
  filterChipSelected: { borderColor: '#f26a21', backgroundColor: '#fff0e6' },
  filterText: { fontSize: 13, color: '#514944', fontWeight: '600' },
  filterTextSelected: { color: '#b94b0c' },
  clearButton: { alignSelf: 'flex-start', paddingVertical: 9 },
  clearText: { color: '#bd5b1d', fontWeight: '600' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, backgroundColor: '#fffaf6' },
  statusTitle: { color: '#292321', fontSize: 19, fontWeight: '700', textAlign: 'center' },
  statusText: { color: '#68615d', fontSize: 15, textAlign: 'center', marginTop: 9 },
  retryButton: { backgroundColor: '#f26a21', paddingHorizontal: 24, paddingVertical: 12, borderRadius: 12, marginTop: 18 },
  retryText: { color: '#ffffff', fontWeight: '700', fontSize: 15 },
});
