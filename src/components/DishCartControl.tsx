import { Pressable, StyleSheet, Text, View } from 'react-native';

interface DishCartControlProps {
  quantity: number;
  onAdd: () => void;
  onIncrease: () => void;
  onDecrease: () => void;
}

export default function DishCartControl({ quantity, onAdd, onIncrease, onDecrease }: DishCartControlProps) {
  if (quantity === 0) {
    return (
      <Pressable accessibilityRole="button" onPress={onAdd} style={styles.addButton}>
        <Text style={styles.addText}>ADD</Text>
      </Pressable>
    );
  }

  return (
    <View style={styles.stepper}>
      <Pressable accessibilityRole="button" accessibilityLabel="Decrease quantity" onPress={onDecrease} style={styles.stepButton}>
        <Text style={styles.stepText}>−</Text>
      </Pressable>
      <Text accessibilityLiveRegion="polite" style={styles.quantity}>{quantity}</Text>
      <Pressable accessibilityRole="button" accessibilityLabel="Increase quantity" onPress={onIncrease} style={styles.stepButton}>
        <Text style={styles.stepText}>+</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  addButton: { minWidth: 88, minHeight: 40, alignItems: 'center', justifyContent: 'center', borderColor: '#f26a21', borderWidth: 1, backgroundColor: '#ffffff', borderRadius: 10 },
  addText: { color: '#d45a16', fontWeight: '700', fontSize: 14 },
  stepper: { minHeight: 40, flexDirection: 'row', alignItems: 'center', borderColor: '#f26a21', borderWidth: 1, borderRadius: 10, backgroundColor: '#ffffff' },
  stepButton: { minWidth: 40, minHeight: 40, alignItems: 'center', justifyContent: 'center' },
  stepText: { color: '#d45a16', fontSize: 21, fontWeight: '600' },
  quantity: { color: '#292321', minWidth: 22, textAlign: 'center', fontWeight: '700' },
});
