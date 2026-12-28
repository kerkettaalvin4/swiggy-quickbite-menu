import { Pressable, StyleSheet, Text } from 'react-native';
import { useCart } from '../state/CartContext';

export default function ViewCartBar({ onPress }: { onPress: () => void }) {
  const { cart, itemCount } = useCart();
  if (itemCount === 0) return null;
  const itemTotal = cart.items.reduce((sum, item) => sum + item.dish.pricePaise * item.quantity, 0);

  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={styles.bar}>
      <Text style={styles.count}>{itemCount} {itemCount === 1 ? 'ITEM' : 'ITEMS'}</Text>
      <Text style={styles.action}>View cart  ›</Text>
      <Text style={styles.total}>₹{(itemTotal / 100).toFixed(2)}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  bar: { position: 'absolute', left: 16, right: 16, bottom: 14, minHeight: 54, borderRadius: 13, backgroundColor: '#24834a', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, elevation: 5 },
  count: { flex: 1, color: '#ffffff', fontSize: 12, fontWeight: '700' },
  action: { color: '#ffffff', fontSize: 15, fontWeight: '700' },
  total: { flex: 1, color: '#ffffff', fontSize: 13, textAlign: 'right' },
});
