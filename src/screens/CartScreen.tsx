import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import DishCartControl from '../components/DishCartControl';
import { useCart } from '../state/CartContext';
import { calculateBill } from '../utils/calculateBill';

function money(paise: number) {
  return `₹${(paise / 100).toFixed(2)}`;
}

export default function CartScreen() {
  const { cart, increase, decrease, remove, clear } = useCart();
  const itemTotal = cart.items.reduce((sum, item) => sum + item.dish.pricePaise * item.quantity, 0);
  const bill = calculateBill(itemTotal);

  if (cart.items.length === 0) {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyIcon}>🛍</Text>
        <Text style={styles.title}>Your cart is empty</Text>
        <Text style={styles.subtitle}>Add a dish from a restaurant menu to get started.</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={cart.items}
      keyExtractor={(item) => item.dish.id}
      contentContainerStyle={styles.list}
      ListHeaderComponent={<Text style={styles.restaurant}>{cart.restaurantName}</Text>}
      renderItem={({ item }) => (
        <View style={styles.item}>
          <View style={styles.itemText}>
            <Text style={styles.dishName}>{item.dish.name}</Text>
            <Text style={styles.price}>{money(item.dish.pricePaise * item.quantity)}</Text>
          </View>
          <DishCartControl
            quantity={item.quantity}
            onAdd={() => undefined}
            onIncrease={() => increase(item.dish.id)}
            onDecrease={() => item.quantity === 1 ? remove(item.dish.id) : decrease(item.dish.id)}
          />
        </View>
      )}
      ListFooterComponent={
        <View style={styles.bill}>
          <Text style={styles.billTitle}>Bill details</Text>
          <BillRow label="Item total" value={money(bill.itemTotalPaise)} />
          <BillRow label="Delivery fee" value={bill.deliveryFeePaise === 0 ? 'FREE' : money(bill.deliveryFeePaise)} />
          <BillRow label="GST (5%)" value={money(bill.gstPaise)} />
          <View style={styles.rule} />
          <BillRow label="To pay" value={money(bill.toPayPaise)} strong />
          <Pressable accessibilityRole="button" onPress={clear} style={styles.clearButton}>
            <Text style={styles.clearText}>Clear cart</Text>
          </Pressable>
        </View>
      }
    />
  );
}

function BillRow({ label, value, strong = false }: { label: string; value: string; strong?: boolean }) {
  return <View style={styles.billRow}><Text style={strong ? styles.strong : styles.label}>{label}</Text><Text style={strong ? styles.strong : styles.value}>{value}</Text></View>;
}

const styles = StyleSheet.create({
  list: { padding: 16, paddingBottom: 32, backgroundColor: '#fffaf6', flexGrow: 1 },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 28, backgroundColor: '#fffaf6' },
  emptyIcon: { fontSize: 38, marginBottom: 12 },
  title: { color: '#292321', fontSize: 21, fontWeight: '700' },
  subtitle: { color: '#68615d', fontSize: 15, textAlign: 'center', marginTop: 8, lineHeight: 21 },
  restaurant: { color: '#292321', fontSize: 19, fontWeight: '700', marginBottom: 8 },
  item: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12, paddingVertical: 14, borderBottomColor: '#e5ddd7', borderBottomWidth: StyleSheet.hairlineWidth },
  itemText: { flex: 1 },
  dishName: { color: '#292321', fontSize: 15, fontWeight: '600' },
  price: { color: '#68615d', marginTop: 5 },
  bill: { marginTop: 24, padding: 16, backgroundColor: '#ffffff', borderRadius: 14 },
  billTitle: { color: '#292321', fontSize: 17, fontWeight: '700', marginBottom: 12 },
  billRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 7 },
  label: { color: '#68615d', fontSize: 14 },
  value: { color: '#292321', fontSize: 14 },
  rule: { height: StyleSheet.hairlineWidth, backgroundColor: '#ded6d0', marginVertical: 7 },
  strong: { color: '#292321', fontSize: 16, fontWeight: '700' },
  clearButton: { alignSelf: 'flex-start', marginTop: 14, paddingVertical: 8 },
  clearText: { color: '#c24836', fontWeight: '600' },
});
