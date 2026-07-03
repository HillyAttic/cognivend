import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, TextInput, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch } from 'react-redux';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { addToCart } from '../../store/slices/cartSlice';
import { Product } from '../../store/slices/productSlice';

const PREMIUM_NAVY = '#0F2167';
const PREMIUM_SURFACE = '#FFFFFF';
const PREMIUM_BG = '#F8FAFC';
const PREMIUM_TEXT = '#1E293B';
const PREMIUM_MUTED = '#64748B';
const ACCENT_TEAL = '#14B8A6';
const ACCENT_EMERALD = '#10B981';

export default function ProductDetailsScreen({ route, navigation }: any) {
  const { product } = route.params as { product: Product };
  const dispatch = useDispatch();
  const [quantity, setQuantity] = useState('1');

  const handleAddToCart = () => {
    const qty = parseInt(quantity) || 1;
    if (qty > product.stock) {
      Alert.alert('Error', `Only ${product.stock} units available`);
      return;
    }
    dispatch(addToCart({ product, quantity: qty }));
    Alert.alert('Success', `${product.name} added to cart`);
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Product Image Placeholder */}
        <View style={styles.imageContainer}>
          <View style={styles.imageBadge}>
            <MaterialCommunityIcons name="package-variant-closed" size={72} color={PREMIUM_NAVY + '25'} />
          </View>
        </View>

        <View style={styles.details}>
          {/* Name & SKU */}
          <Text style={styles.name}>{product.name}</Text>
          <View style={styles.metaRow}>
            <Text style={styles.sku}>SKU: {product.sku}</Text>
            <View style={styles.categoryBadge}>
              <Text style={styles.category}>{product.category.toUpperCase()}</Text>
            </View>
          </View>

          {/* Price Card */}
          <View style={styles.priceCard}>
            <Text style={styles.priceLabel}>Unit Price</Text>
            <Text style={styles.price}>${product.price.toFixed(2)}</Text>
          </View>

          {/* Stock Card */}
          <View style={styles.stockCard}>
            <View style={styles.stockHeader}>
              <MaterialCommunityIcons name="check-circle" size={18} color={ACCENT_EMERALD} />
              <Text style={styles.stockLabel}>Available Stock</Text>
            </View>
            <Text style={styles.stock}>{product.stock} {product.unit}</Text>
          </View>

          {/* Description */}
          <Text style={styles.descriptionLabel}>Description</Text>
          <Text style={styles.description}>{product.description || 'High-quality product for your business needs. Order now for fast delivery.'}</Text>

          {/* Quantity Stepper */}
          <View style={styles.quantitySection}>
            <Text style={styles.quantityLabel}>Quantity</Text>
            <View style={styles.quantityInput}>
              <TouchableOpacity
                style={styles.qtyBtn}
                onPress={() => setQuantity(Math.max(1, parseInt(quantity) - 1).toString())}
                activeOpacity={0.8}
              >
                <MaterialCommunityIcons name="minus" size={20} color={PREMIUM_NAVY} />
              </TouchableOpacity>
              <TextInput
                style={styles.quantityValue}
                value={quantity}
                onChangeText={setQuantity}
                keyboardType="number-pad"
              />
              <TouchableOpacity
                style={styles.qtyBtn}
                onPress={() => setQuantity((parseInt(quantity) + 1).toString())}
                activeOpacity={0.8}
              >
                <MaterialCommunityIcons name="plus" size={20} color={PREMIUM_NAVY} />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Add to Cart Button */}
      <TouchableOpacity style={styles.addButton} onPress={handleAddToCart} activeOpacity={0.9}>
        <MaterialCommunityIcons name="cart-plus" size={22} color="#FFFFFF" />
        <Text style={styles.addButtonText}>Add to Cart</Text>
        <Text style={styles.addButtonQty}>${(product.price * (parseInt(quantity) || 1)).toFixed(2)}</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: PREMIUM_BG },
  scrollContent: { paddingBottom: 20 },
  imageContainer: {
    backgroundColor: '#E0E7FF',
    borderRadius: 20,
    height: 220,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 16,
    marginTop: 8,
    marginBottom: 20,
  },
  imageBadge: {
    width: 120,
    height: 120,
    backgroundColor: PREMIUM_SURFACE,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: PREMIUM_NAVY,
    shadowOpacity: 0.1,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  details: { paddingHorizontal: 16 },
  name: { fontSize: 22, fontWeight: '800', color: PREMIUM_TEXT, marginBottom: 8, letterSpacing: -0.3 },
  metaRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 },
  sku: { fontSize: 12, color: PREMIUM_MUTED, fontWeight: '600' },
  categoryBadge: {
    backgroundColor: '#E0E7FF',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  category: { fontSize: 10, fontWeight: '800', color: PREMIUM_NAVY, letterSpacing: 0.5 },
  priceCard: {
    backgroundColor: PREMIUM_SURFACE,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  priceLabel: { fontSize: 12, color: PREMIUM_MUTED, fontWeight: '600', marginBottom: 4 },
  price: { fontSize: 32, fontWeight: '800', color: PREMIUM_NAVY, letterSpacing: -1 },
  stockCard: {
    backgroundColor: PREMIUM_SURFACE,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  stockHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 6 },
  stockLabel: { fontSize: 12, color: PREMIUM_MUTED, fontWeight: '600' },
  stock: { fontSize: 20, fontWeight: '700', color: ACCENT_EMERALD },
  descriptionLabel: { fontSize: 14, fontWeight: '700', color: PREMIUM_TEXT, marginBottom: 8 },
  description: { fontSize: 13, color: PREMIUM_MUTED, lineHeight: 22, marginBottom: 20 },
  quantitySection: { marginBottom: 24 },
  quantityLabel: { fontSize: 14, fontWeight: '700', color: PREMIUM_TEXT, marginBottom: 10 },
  quantityInput: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: PREMIUM_SURFACE,
    borderRadius: 14,
    paddingHorizontal: 12,
    height: 52,
    gap: 12,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  qtyBtn: {
    width: 36,
    height: 36,
    backgroundColor: '#F1F5F9',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quantityValue: { flex: 1, textAlign: 'center', fontSize: 18, fontWeight: '700', color: PREMIUM_TEXT },
  addButton: {
    flexDirection: 'row',
    backgroundColor: PREMIUM_NAVY,
    margin: 12,
    borderRadius: 14,
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
    shadowColor: PREMIUM_NAVY,
    shadowOpacity: 0.3,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 5,
  },
  addButtonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700', flex: 1 },
  addButtonQty: { color: '#FFFFFF', fontSize: 16, fontWeight: '800', marginRight: 8 },
});
