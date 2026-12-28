import { Image } from 'expo-image';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { Restaurant } from '../types/menu';
import { useFavourites } from '../state/FavouritesContext';

interface RestaurantCardProps {
  restaurant: Restaurant;
  onPress: () => void;
}

export default function RestaurantCard({ restaurant, onPress }: RestaurantCardProps) {
  const { favouriteIds, toggleFavourite } = useFavourites();
  const isFavourite = favouriteIds.includes(restaurant.id);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Open ${restaurant.name}, rated ${restaurant.rating}`}
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <Image
        source={{ uri: restaurant.imageUrl }}
        style={styles.image}
        contentFit="cover"
        transition={180}
        accessibilityLabel={`${restaurant.name} restaurant`}
      />
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={isFavourite ? `Remove ${restaurant.name} from favourites` : `Add ${restaurant.name} to favourites`}
        accessibilityState={{ selected: isFavourite }}
        onPress={(event) => {
          event.stopPropagation();
          toggleFavourite(restaurant.id);
        }}
        style={styles.heartButton}
      >
        <Text style={[styles.heart, isFavourite && styles.heartFilled]}>{isFavourite ? '♥' : '♡'}</Text>
      </Pressable>
      <View style={styles.details}>
        <View style={styles.nameRow}>
          <Text style={styles.name} numberOfLines={1}>{restaurant.name}</Text>
          <Text style={styles.rating}>★ {restaurant.rating.toFixed(1)}</Text>
        </View>
        <Text style={styles.cuisines} numberOfLines={1}>{restaurant.cuisines.join(' · ')}</Text>
        <Text style={styles.meta}>{restaurant.deliveryTimeMinutes} min · ₹{(restaurant.costForTwoPaise / 100).toFixed(0)} for two</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 18,
    marginBottom: 16,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#38241a',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
  },
  pressed: { opacity: 0.85 },
  image: { width: '100%', height: 170, backgroundColor: '#f1e9e4' },
  heartButton: { position: 'absolute', top: 12, right: 12, width: 44, height: 44, alignItems: 'center', justifyContent: 'center', borderRadius: 22, backgroundColor: '#ffffffee' },
  heart: { fontSize: 27, color: '#514944' },
  heartFilled: { color: '#e94e4e' },
  details: { paddingHorizontal: 16, paddingVertical: 13 },
  nameRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 },
  name: { flex: 1, color: '#292321', fontSize: 18, fontWeight: '700' },
  rating: { color: '#267346', fontWeight: '700' },
  cuisines: { color: '#68615d', fontSize: 14, marginTop: 5 },
  meta: { color: '#68615d', fontSize: 13, marginTop: 8 },
});
