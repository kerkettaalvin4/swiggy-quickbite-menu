import { Image } from 'expo-image';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import type { Dish, Restaurant } from '../types/menu';

interface DishDetailsScreenProps {
  dish: Dish;
  restaurant: Restaurant;
}

export default function DishDetailsScreen({ dish, restaurant }: DishDetailsScreenProps) {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image source={{ uri: dish.imageUrl }} style={styles.image} contentFit="cover" />
      <View style={styles.details}>
        <View style={[styles.foodMark, dish.isVeg ? styles.vegMark : styles.nonVegMark]}>
          <View style={[styles.foodDot, dish.isVeg ? styles.vegDot : styles.nonVegDot]} />
        </View>
        {dish.isBestseller ? <Text style={styles.bestseller}>Bestseller</Text> : null}
        <Text style={styles.name}>{dish.name}</Text>
        <Text style={styles.price}>₹{(dish.pricePaise / 100).toFixed(2)}</Text>
        <Text style={styles.rating}>★ {dish.rating.toFixed(1)} · {restaurant.name}</Text>
        <Text style={styles.description}>{dish.description}</Text>
        <Pressable
          accessibilityRole="button"
          style={styles.addButton}
          onPress={() => Alert.alert('Cart coming next', 'Adding dishes will be connected when we build cart management.')}
        >
          <Text style={styles.addText}>ADD</Text>
        </Pressable>
        <Text style={styles.note}>Cart controls will be connected in the next milestone.</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, backgroundColor: '#fffaf6' },
  image: { width: '100%', height: 300, backgroundColor: '#f1e9e4' },
  details: { padding: 20 },
  foodMark: { width: 18, height: 18, borderWidth: 1, alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  vegMark: { borderColor: '#27844c' },
  nonVegMark: { borderColor: '#c83c32' },
  foodDot: { width: 8, height: 8, borderRadius: 4 },
  vegDot: { backgroundColor: '#27844c' },
  nonVegDot: { backgroundColor: '#c83c32' },
  bestseller: { color: '#bd5b1d', fontSize: 13, fontWeight: '700', marginBottom: 5 },
  name: { color: '#292321', fontSize: 25, fontWeight: '700' },
  price: { color: '#292321', fontSize: 18, marginTop: 8 },
  rating: { color: '#267346', fontWeight: '600', marginTop: 10 },
  description: { color: '#68615d', fontSize: 15, lineHeight: 22, marginTop: 16 },
  addButton: { alignSelf: 'flex-start', minWidth: 104, minHeight: 44, alignItems: 'center', justifyContent: 'center', borderColor: '#f26a21', borderWidth: 1, backgroundColor: '#ffffff', borderRadius: 11, marginTop: 24 },
  addText: { color: '#d45a16', fontWeight: '700', fontSize: 15 },
  note: { color: '#827a75', fontSize: 12, marginTop: 8 },
});
