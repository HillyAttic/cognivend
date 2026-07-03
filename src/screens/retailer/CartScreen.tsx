import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs';
import { useSelector, useDispatch } from 'react-redux';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { RootState } from '../../store';
import { removeFromCart, updateQuantity } from '../../store/slices/cartSlice';

const PREMIUM_NAVY = '#0F2167';
const PREMIUM_SURFACE = '#FFFFFF';
const PREMIUM_BG = '#F8FAFC';
const PREMIUM_TEXT = '#1E293B';
const PREMIUM_MUTED = '#64748B';
const ACCENT_TEAL = '#14B8A6';
const ACCENT_ROSE = '#EF4444';

export default function CartScreen({ navigation }: any) {
  const dispatch = useDispatch();
  const { items, totalAmount } = useSelector((state: RootState) => state.cart);
  const tabBarHeight = useBottomTabBarHeight();

  const handleCheckout = () => {
    if (items.length === 0) {
      Alert.alert('Empty Cart', 'Add items to proceed');
      return;
    }
    navigation.navigate('Checkout', { items, totalAmount });
  };

  const renderItem = ({ item }: any) => (
    <View style={styles.card}>
      <View style={styles.itemImage}>
        <MaterialCommunityIcons name="package-variant" size={28} color={PREMIUM_NAVY} />
      </View>
      <View style={styles.itemDetails}>
        <Text style={styles.itemName} numberOfLines={1}>{item.product.name}</Text>
        <Text style={styles.itemSku}>{item.product.sku}</Text>
        <Text style={styles.itemPrice}>${(item.product.price * item.quantity).toFixed(2)}</Text>
      </View>
      <View style={styles.itemActions}>
        <TouchableOpacity
          style={[styles.qtyButton, styles.qtyButtonLeft]}
          onPress={() => dispatch(updateQuantity({ productId: item.product.id, quantity: item.quantity - 1 }))}
        >
          <MaterialCommunityIcons name="minus" size={16} color={PREMIUM_NAVY} />
        </TouchableOpacity>
        <Text style={styles.quantity}>{item.quantity}</Text>
        <TouchableOpacity
          style={[styles.qtyButton, styles.qtyButtonRight]}
          onPress={() => dispatch(updateQuantity({ productId: item.product.id, quantity: item.quantity + 1 }))}
        >
          <MaterialCommunityIcons name="plus" size={16} color={PREMIUM_NAVY} />
        </TouchableOpacity>
      </View>
      <TouchableOpacity style={styles.deleteButton} onPress={() => dispatch(removeFromCart(item.product.id))}>
        <MaterialCommunityIcons name="delete-outline" size={20} color={ACCENT_ROSE} />
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      {items.length === 0 ? (
        <View style={[styles.emptyContainer, { paddingBottom: tabBarHeight }]}>
          <MaterialCommunityIcons name="shopping-outline" size={72} color="#CBD5E1" />
          <Text style={styles.emptyTitle}>Your cart is empty</Text>
          <Text style={styles.emptySubtitle}>Add items from the catalog to get started.</Text>
          <TouchableOpacity style={styles.browseButton} onPress={() => navigation.navigate('Catalog')}>
            <Text style={styles.browseText}>Browse Products</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <>
          <FlatList
            data={items}
            renderItem={renderItem}
            keyExtractor={(item) => item.product.id}
            contentContainerStyle={[styles.listContent, { paddingBottom: 16 + tabBarHeight }]}
            showsVerticalScrollIndicator={false}
          />

          <View style={[styles.footer, { paddingBottom: 20 + tabBarHeight }]}>
            <View style={styles.totalSection}>
              <Text style={styles.totalLabel}>Total Amount</Text>
              <Text style={styles.totalAmount}>${totalAmount.toFixed(2)}</Text>
            </View>
            <TouchableOpacity style={styles.checkoutButton} onPress={handleCheckout}>
              <MaterialCommunityIcons name="credit-card-outline" size={20} color="#FFFFFF" />
              <Text style={styles.checkoutText}>Proceed to Checkout</Text>
            </TouchableOpacity>
          </View>
        </>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: PREMIUM_BG,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: PREMIUM_TEXT,
    marginTop: 16,
  },
  emptySubtitle: {
    fontSize: 14,
    color: PREMIUM_MUTED,
    marginTop: 6,
    textAlign: 'center',
  },
  browseButton: {
    marginTop: 24,
    backgroundColor: PREMIUM_NAVY,
    paddingHorizontal: 28,
    paddingVertical: 14,
    borderRadius: 12,
    shadowColor: PREMIUM_NAVY,
    shadowOpacity: 0.15,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  browseText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 15,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    gap: 12,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: PREMIUM_SURFACE,
    borderRadius: 16,
    padding: 14,
    alignItems: 'center',
    gap: 12,
    shadowColor: '#000000',
    shadowOpacity: 0.04,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  itemImage: {
    width: 52,
    height: 52,
    backgroundColor: '#EFF6FF',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  itemDetails: {
    flex: 1,
  },
  itemName: {
    fontSize: 14,
    fontWeight: '700',
    color: PREMIUM_TEXT,
  },
  itemSku: {
    fontSize: 11,
    color: PREMIUM_MUTED,
    marginTop: 2,
    fontWeight: '500',
  },
  itemPrice: {
    fontSize: 15,
    fontWeight: '800',
    color: PREMIUM_NAVY,
    marginTop: 6,
  },
  itemActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  qtyButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: PREMIUM_BG,
    justifyContent: 'center',
    alignItems: 'center',
  },
  qtyButtonLeft: {
    backgroundColor: '#F1F5F9',
  },
  qtyButtonRight: {
    backgroundColor: '#F1F5F9',
  },
  quantity: {
    fontSize: 14,
    fontWeight: '700',
    color: PREMIUM_TEXT,
    minWidth: 24,
    textAlign: 'center',
  },
  deleteButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#FEF2F2',
    justifyContent: 'center',
    alignItems: 'center',
  },
  footer: {
    backgroundColor: PREMIUM_SURFACE,
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    shadowColor: '#000000',
    shadowOpacity: 0.04,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: -4 },
    elevation: 4,
  },
  totalSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  totalLabel: {
    fontSize: 15,
    color: PREMIUM_MUTED,
    fontWeight: '600',
  },
  totalAmount: {
    fontSize: 22,
    fontWeight: '800',
    color: PREMIUM_NAVY,
  },
  checkoutButton: {
    flexDirection: 'row',
    backgroundColor: PREMIUM_NAVY,
    borderRadius: 12,
    height: 52,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
    shadowColor: PREMIUM_NAVY,
    shadowOpacity: 0.2,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  },
  checkoutText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});
