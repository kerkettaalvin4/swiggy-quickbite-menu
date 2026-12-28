import { Image } from 'expo-image';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import DishCartControl from '../components/DishCartControl';
import ViewCartBar from '../components/ViewCartBar';
import { useCart } from '../state/CartContext';
import type { Dish, Restaurant } from '../types/menu';

interface RestaurantMenuScreenProps {
  restaurant: Restaurant;
  onOpenDish: (dish: Dish) => void;
  onViewCart: () => void;
}

export default function RestaurantMenuScreen({ restaurant, onOpenDish, onViewCart }: RestaurantMenuScreenProps) {
  const { cart, addDish, increase, decrease } = useCart();

  return (
    <View style={styles.screen}>
    <FlatList
      data={restaurant.dishes}
      keyExtractor={(dish) => dish.id}
      contentContainerStyle={styles.list}
      ListHeaderComponent={
        <View style={styles.intro}>
          <Text style={styles.cuisines}>{restaurant.cuisines.join(' · ')}</Text>
          <Text style={styles.summary}>★ {restaurant.rating.toFixed(1)}  ·  {restaurant.deliveryTimeMinutes} min delivery</Text>
          <Text style={styles.sectionTitle}>Menu</Text>
        </View>
      }
      renderItem={({ item }) => (
        <View style={styles.dish}>
          <Pressable accessibilityRole="button" accessibilityLabel={`View ${item.name} details`} onPress={() => onOpenDish(item)} style={styles.dishInfo}>
            <View style={[styles.foodMark, item.isVeg ? styles.vegMark : styles.nonVegMark]}>
              <View style={[styles.foodDot, item.isVeg ? styles.vegDot : styles.nonVegDot]} />
            </View>
            <Text style={styles.dishName}>{item.name}</Text>
            <Text style={styles.price}>₹{(item.pricePaise / 100).toFixed(2)}</Text>
            <Text style={styles.description}>{item.description}</Text>
            {item.isBestseller ? <Text style={styles.bestseller}>Bestseller</Text> : null}
          </Pressable>
          <View style={styles.dishActions}>
            <Image source={{ uri: item.imageUrl }} style={styles.image} contentFit="cover" />
            <DishCartControl
              quantity={cart.items.find((cartItem) => cartItem.dish.id === item.id)?.quantity ?? 0}
              onAdd={() => addDish(restaurant.id, restaurant.name, item)}
              onIncrease={() => increase(item.id)}
              onDecrease={() => decrease(item.id)}
            />
          </View>
        </View>
      )}
      showsVerticalScrollIndicator={false}
    />
    <ViewCartBar onPress={onViewCart} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#fffaf6' },
  list: { paddingHorizontal: 16, paddingBottom: 100, backgroundColor: '#fffaf6' },
  intro: { paddingTop: 17, paddingBottom: 7 },
  cuisines: { color: '#68615d', fontSize: 14 },
  summary: { color: '#267346', fontWeight: '600', marginTop: 8 },
  sectionTitle: { color: '#292321', fontSize: 21, fontWeight: '700', marginTop: 22 },
  dish: { flexDirection: 'row', justifyContent: 'space-between', gap: 14, paddingVertical: 17, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: '#ded6d0' },
  dishInfo: { flex: 1 },
  dishActions: { alignItems: 'center', gap: 8 },
  foodMark: { width: 17, height: 17, borderWidth: 1, alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  vegMark: { borderColor: '#27844c' },
  nonVegMark: { borderColor: '#c83c32' },
  foodDot: { width: 7, height: 7, borderRadius: 4 },
  vegDot: { backgroundColor: '#27844c' },
  nonVegDot: { backgroundColor: '#c83c32' },
  dishName: { color: '#292321', fontSize: 16, fontWeight: '700' },
  price: { color: '#292321', marginTop: 5 },
  description: { color: '#68615d', fontSize: 13, lineHeight: 18, marginTop: 7 },
  bestseller: { color: '#bd5b1d', fontWeight: '600', fontSize: 12, marginTop: 8 },
  image: { width: 104, height: 104, borderRadius: 14, backgroundColor: '#f1e9e4' },
});
