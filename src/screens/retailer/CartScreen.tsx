import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, FlatList, Alert } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { RootState } from '../../store';
import { removeFromCart, updateQuantity } from '../../store/slices/cartSlice';

export default function CartScreen({ navigation }: any) {
  const dispatch = useDispatch();
  const { items, totalAmount } = useSelector((state: RootState) => state.cart);

  const handleCheckout = () => {
    if (items.length === 0) {
      Alert.alert('Empty Cart', 'Add items to proceed');
      return;
    }
    navigation.navigate('Checkout', { items, totalAmount });
  };

  return (
    <SafeAreaView style={styles.container}>
      {items.length === 0 ? (
        <View style={styles.emptyContainer}>
          <MaterialCommunityIcons name="shopping-outline" size={48} color="#999" />
          <Text style={styles.emptyText}>Your cart is empty</Text>
          <TouchableOpacity style={styles.browseButton} onPress={() => navigation.navigate('Catalog')}>
            <Text style={styles.browseText}>Browse Products</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <>
          <FlatList
            data={items}
            renderItem={({ item }) => (
              <View style={styles.cartItem}>
                <View style={styles.itemImage}>
                  <MaterialCommunityIcons name="package-variant" size={32} color="#0052CC" />
                </View>
                <View style={styles.itemDetails}>
                  <Text style={styles.itemName}>{item.product.name}</Text>
                  <Text style={styles.itemSku}>{item.product.sku}</Text>
                  <Text style={styles.itemPrice}>${(item.product.price * item.quantity).toFixed(2)}</Text>
                </View>
                <View style={styles.itemActions}>
                  <TouchableOpacity onPress={() => dispatch(updateQuantity({ productId: item.product.id, quantity: item.quantity - 1 }))}>
                    <MaterialCommunityIcons name="minus-circle" size={20} color="#999" />
                  </TouchableOpacity>
                  <Text style={styles.quantity}>{item.quantity}</Text>
                  <TouchableOpacity onPress={() => dispatch(updateQuantity({ productId: item.product.id, quantity: item.quantity + 1 }))}>
                    <MaterialCommunityIcons name="plus-circle" size={20} color="#0052CC" />
                  </TouchableOpacity>
                </View>
                <TouchableOpacity onPress={() => dispatch(removeFromCart(item.product.id))}>
                  <MaterialCommunityIcons name="delete" size={20} color="#FF6B35" />
                </TouchableOpacity>
              </View>
            )}
            keyExtractor={(item) => item.product.id}
            contentContainerStyle={styles.listContent}
          />

          <View style={styles.footer}>
            <View style={styles.totalSection}>
              <Text style={styles.totalLabel}>Total Amount</Text>
              <Text style={styles.totalAmount}>${totalAmount.toFixed(2)}</Text>
            </View>
            <TouchableOpacity style={styles.checkoutButton} onPress={handleCheckout}>
              <MaterialCommunityIcons name="credit-card" size={20} color="#FFFFFF" />
              <Text style={styles.checkoutText}>Proceed to Checkout</Text>
            </TouchableOpacity>
          </View>
        </>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FA' },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyText: { fontSize: 16, color: '#999', marginTop: 12 },
  browseButton: { marginTop: 20, backgroundColor: '#0052CC', paddingHorizontal: 24, paddingVertical: 12, borderRadius: 8 },
  browseText: { color: '#FFFFFF', fontWeight: '600' },
  listContent: { paddingHorizontal: 12, paddingVertical: 12 },
  cartItem: { flexDirection: 'row', backgroundColor: '#FFFFFF', borderRadius: 8, padding: 12, marginBottom: 12, alignItems: 'center', gap: 12 },
  itemImage: { width: 60, height: 60, backgroundColor: '#E8F0FE', borderRadius: 8, justifyContent: 'center', alignItems: 'center' },
  itemDetails: { flex: 1 },
  itemName: { fontSize: 13, fontWeight: '600', color: '#000' },
  itemSku: { fontSize: 10, color: '#999', marginTop: 2 },
  itemPrice: { fontSize: 14, fontWeight: '700', color: '#0052CC', marginTop: 4 },
  itemActions: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  quantity: { fontSize: 12, fontWeight: '600', color: '#000', marginHorizontal: 4, minWidth: 20, textAlign: 'center' },
  footer: { backgroundColor: '#FFFFFF', padding: 16, borderTopWidth: 1, borderTopColor: '#E0E0E0' },
  totalSection: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  totalLabel: { fontSize: 14, color: '#666', fontWeight: '600' },
  totalAmount: { fontSize: 20, fontWeight: '700', color: '#0052CC' },
  checkoutButton: { flexDirection: 'row', backgroundColor: '#0052CC', borderRadius: 8, height: 48, justifyContent: 'center', alignItems: 'center', gap: 8 },
  checkoutText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
});
