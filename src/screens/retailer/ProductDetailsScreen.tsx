import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView, TextInput, Alert } from 'react-native';
import { useDispatch } from 'react-redux';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { addToCart } from '../../store/slices/cartSlice';
import { Product } from '../../store/slices/productSlice';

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
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.imageContainer}>
          <MaterialCommunityIcons name="package-variant" size={80} color="#0052CC" />
        </View>

        <View style={styles.details}>
          <Text style={styles.name}>{product.name}</Text>
          <Text style={styles.sku}>SKU: {product.sku}</Text>
          <Text style={styles.category}>{product.category.toUpperCase()}</Text>

          <View style={styles.priceContainer}>
            <Text style={styles.priceLabel}>Price</Text>
            <Text style={styles.price}>${product.price.toFixed(2)}</Text>
          </View>

          <View style={styles.stockContainer}>
            <Text style={styles.stockLabel}>Available Stock</Text>
            <Text style={styles.stock}>{product.stock} {product.unit}</Text>
          </View>

          <Text style={styles.descriptionLabel}>Description</Text>
          <Text style={styles.description}>{product.description || 'High-quality product for your business needs'}</Text>

          <View style={styles.quantitySection}>
            <Text style={styles.quantityLabel}>Quantity</Text>
            <View style={styles.quantityInput}>
              <TouchableOpacity onPress={() => setQuantity(Math.max(1, parseInt(quantity) - 1).toString())}>
                <MaterialCommunityIcons name="minus" size={24} color="#0052CC" />
              </TouchableOpacity>
              <TextInput
                style={styles.quantityValue}
                value={quantity}
                onChangeText={setQuantity}
                keyboardType="number-pad"
              />
              <TouchableOpacity onPress={() => setQuantity((parseInt(quantity) + 1).toString())}>
                <MaterialCommunityIcons name="plus" size={24} color="#0052CC" />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>

      <TouchableOpacity style={styles.addButton} onPress={handleAddToCart}>
        <MaterialCommunityIcons name="shopping-outline" size={20} color="#FFFFFF" />
        <Text style={styles.addButtonText}>Add to Cart</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FA' },
  scrollContent: { paddingHorizontal: 16, paddingVertical: 12 },
  imageContainer: { backgroundColor: '#E8F0FE', borderRadius: 12, height: 200, justifyContent: 'center', alignItems: 'center', marginBottom: 24 },
  details: {},
  name: { fontSize: 22, fontWeight: '700', color: '#000', marginBottom: 4 },
  sku: { fontSize: 12, color: '#666', marginBottom: 8 },
  category: { fontSize: 11, fontWeight: '600', color: '#0052CC', marginBottom: 16 },
  priceContainer: { backgroundColor: '#FFFFFF', borderRadius: 8, padding: 12, marginBottom: 12 },
  priceLabel: { fontSize: 12, color: '#666', marginBottom: 4 },
  price: { fontSize: 28, fontWeight: '700', color: '#0052CC' },
  stockContainer: { backgroundColor: '#FFFFFF', borderRadius: 8, padding: 12, marginBottom: 16 },
  stockLabel: { fontSize: 12, color: '#666', marginBottom: 4 },
  stock: { fontSize: 18, fontWeight: '600', color: '#2D5F2E' },
  descriptionLabel: { fontSize: 14, fontWeight: '600', color: '#000', marginBottom: 8 },
  description: { fontSize: 13, color: '#666', lineHeight: 20, marginBottom: 20 },
  quantitySection: { marginBottom: 24 },
  quantityLabel: { fontSize: 14, fontWeight: '600', color: '#000', marginBottom: 10 },
  quantityInput: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF', borderRadius: 8, paddingHorizontal: 12, height: 48, gap: 12 },
  quantityValue: { flex: 1, textAlign: 'center', fontSize: 16, fontWeight: '600', color: '#000' },
  addButton: { flexDirection: 'row', backgroundColor: '#0052CC', margin: 12, borderRadius: 8, height: 48, justifyContent: 'center', alignItems: 'center', gap: 8 },
  addButtonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
});
