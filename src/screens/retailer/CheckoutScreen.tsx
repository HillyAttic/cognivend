import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch } from 'react-redux';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import orderService from '../../services/orderService';
import { clearCart } from '../../store/slices/cartSlice';
import { addOrder } from '../../store/slices/orderSlice';

const PREMIUM_NAVY = '#0F2167';
const PREMIUM_SURFACE = '#FFFFFF';
const PREMIUM_BG = '#F8FAFC';
const PREMIUM_TEXT = '#1E293B';
const PREMIUM_MUTED = '#64748B';
const ACCENT_TEAL = '#14B8A6';
const ACCENT_EMERALD = '#10B981';
const ACCENT_AMBER = '#F59E0B';
const ACCENT_ROSE = '#EF4444';

export default function CheckoutScreen({ route, navigation }: any) {
  const dispatch = useDispatch();
  const { items, totalAmount } = route.params;
  const [loading, setLoading] = useState(false);

  const handlePlaceOrder = async () => {
    setLoading(true);
    try {
      const orderItems = items.map((item: any) => ({
        productId: item.product.id,
        productName: item.product.name,
        quantity: item.quantity,
        price: item.product.price,
        subtotal: item.product.price * item.quantity,
      }));

      const order = await orderService.createOrder('user_123', orderItems, totalAmount);
      dispatch(addOrder(order));
      dispatch(clearCart());

      Alert.alert('Success', 'Order placed successfully', [{ text: 'OK', onPress: () => navigation.navigate('Orders') }]);
    } catch (error) {
      Alert.alert('Error', 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.summaryCard}>
          <Text style={styles.sectionTitle}>Order Summary</Text>
          {items.map((item: any, index: number) => (
            <View key={index} style={styles.summaryItem}>
              <Text style={styles.itemName}>{item.product.name}</Text>
              <Text style={styles.itemDetails}>{item.quantity} x ${item.product.price.toFixed(2)}</Text>
            </View>
          ))}
        </View>

        <View style={styles.divider} />

        <View style={styles.summaryCard}>
          <View style={styles.totalRow}>
            <Text style={styles.label}>Subtotal</Text>
            <Text style={styles.value}>${totalAmount.toFixed(2)}</Text>
          </View>
          <View style={styles.totalRow}>
            <Text style={styles.label}>Shipping</Text>
            <Text style={styles.value}>FREE</Text>
          </View>
          <View style={styles.totalRow}>
            <Text style={styles.label}>Tax</Text>
            <Text style={styles.value}>$0.00</Text>
          </View>
        </View>

        <View style={styles.divider} />

        <View style={styles.summaryCard}>
          <View style={styles.grandTotal}>
            <Text style={styles.grandTotalLabel}>Total Amount</Text>
            <Text style={styles.grandTotalAmount}>${totalAmount.toFixed(2)}</Text>
          </View>
        </View>

        <View style={styles.infoCard}>
          <MaterialCommunityIcons name="information-outline" size={18} color={PREMIUM_NAVY} />
          <Text style={styles.termsText}>Payment will be processed after order confirmation</Text>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.cancelButton} onPress={() => navigation.goBack()} disabled={loading}>
          <Text style={styles.cancelText}>Cancel</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.placeButton, loading && styles.disabledButton]} onPress={handlePlaceOrder} disabled={loading}>
          {loading ? <ActivityIndicator color="#FFFFFF" /> : <Text style={styles.placeText}>Place Order</Text>}
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: PREMIUM_BG },
  scrollContent: { paddingHorizontal: 16, paddingVertical: 12 },
  summaryCard: {
    backgroundColor: PREMIUM_SURFACE,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: PREMIUM_TEXT, marginBottom: 14 },
  summaryItem: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#F1F5F9' },
  itemName: { fontSize: 14, color: PREMIUM_TEXT, fontWeight: '600' },
  itemDetails: { fontSize: 13, color: PREMIUM_MUTED },
  divider: { height: 8 },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 10 },
  label: { fontSize: 14, color: PREMIUM_MUTED, fontWeight: '500' },
  value: { fontSize: 14, fontWeight: '700', color: PREMIUM_TEXT },
  grandTotal: {
    backgroundColor: '#E0E7FF',
    borderRadius: 12,
    padding: 18,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  grandTotalLabel: { fontSize: 15, color: PREMIUM_NAVY, fontWeight: '700' },
  grandTotalAmount: { fontSize: 26, fontWeight: '800', color: PREMIUM_NAVY },
  infoCard: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 12,
    padding: 14,
    backgroundColor: '#E0E7FF',
    borderRadius: 12,
    alignItems: 'center',
  },
  termsText: { flex: 1, fontSize: 13, color: PREMIUM_NAVY, fontWeight: '600', lineHeight: 18 },
  footer: { flexDirection: 'row', gap: 12, padding: 14, backgroundColor: PREMIUM_SURFACE, borderTopWidth: 1, borderTopColor: '#F1F5F9' },
  cancelButton: {
    flex: 1,
    borderWidth: 1.5,
    borderColor: PREMIUM_NAVY,
    borderRadius: 12,
    height: 52,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cancelText: { color: PREMIUM_NAVY, fontWeight: '700', fontSize: 15 },
  placeButton: {
    flex: 1,
    backgroundColor: PREMIUM_NAVY,
    borderRadius: 12,
    height: 52,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
  placeText: { color: '#FFFFFF', fontWeight: '700', fontSize: 15 },
  disabledButton: { opacity: 0.6 },
});
