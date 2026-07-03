import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { useDispatch } from 'react-redux';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import orderService from '../../services/orderService';
import { clearCart } from '../../store/slices/cartSlice';
import { addOrder } from '../../store/slices/orderSlice';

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
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Order Summary</Text>
          {items.map((item: any, index: number) => (
            <View key={index} style={styles.summaryItem}>
              <Text style={styles.itemName}>{item.product.name}</Text>
              <Text style={styles.itemDetails}>{item.quantity} x ${item.product.price.toFixed(2)}</Text>
            </View>
          ))}
        </View>

        <View style={styles.divider} />

        <View style={styles.section}>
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

        <View style={styles.section}>
          <View style={styles.grandTotal}>
            <Text style={styles.grandTotalLabel}>Total Amount</Text>
            <Text style={styles.grandTotalAmount}>${totalAmount.toFixed(2)}</Text>
          </View>
        </View>

        <View style={styles.termsContainer}>
          <MaterialCommunityIcons name="information-outline" size={16} color="#0052CC" />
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
  container: { flex: 1, backgroundColor: '#F5F7FA' },
  scrollContent: { paddingHorizontal: 16, paddingVertical: 12 },
  section: { backgroundColor: '#FFFFFF', borderRadius: 8, padding: 12, marginBottom: 12 },
  sectionTitle: { fontSize: 14, fontWeight: '600', color: '#000', marginBottom: 12 },
  summaryItem: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: '#F0F0F0' },
  itemName: { fontSize: 13, color: '#000', fontWeight: '500' },
  itemDetails: { fontSize: 12, color: '#666' },
  divider: { height: 1, backgroundColor: '#E0E0E0', marginVertical: 8 },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8 },
  label: { fontSize: 13, color: '#666' },
  value: { fontSize: 13, fontWeight: '600', color: '#000' },
  grandTotal: { backgroundColor: '#E8F0FE', borderRadius: 8, padding: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  grandTotalLabel: { fontSize: 14, color: '#0052CC', fontWeight: '600' },
  grandTotalAmount: { fontSize: 24, fontWeight: '700', color: '#0052CC' },
  termsContainer: { flexDirection: 'row', gap: 8, marginTop: 12, padding: 12, backgroundColor: '#E8F0FE', borderRadius: 8, alignItems: 'flex-start' },
  termsText: { flex: 1, fontSize: 12, color: '#0052CC', lineHeight: 16 },
  footer: { flexDirection: 'row', gap: 12, padding: 12, backgroundColor: '#FFFFFF', borderTopWidth: 1, borderTopColor: '#E0E0E0' },
  cancelButton: { flex: 1, borderWidth: 1, borderColor: '#0052CC', borderRadius: 8, height: 48, justifyContent: 'center', alignItems: 'center' },
  cancelText: { color: '#0052CC', fontWeight: '600' },
  placeButton: { flex: 1, backgroundColor: '#0052CC', borderRadius: 8, height: 48, justifyContent: 'center', alignItems: 'center' },
  placeText: { color: '#FFFFFF', fontWeight: '600' },
  disabledButton: { opacity: 0.6 },
});
