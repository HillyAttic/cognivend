import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, FlatList, TextInput, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { setProducts, setSelectedCategory, setLoading } from '../../store/slices/productSlice';
import productService from '../../services/productService';
import { RootState } from '../../store';

const PREMIUM_NAVY = '#0F2167';
const PREMIUM_SURFACE = '#FFFFFF';
const PREMIUM_BG = '#F8FAFC';
const PREMIUM_TEXT = '#1E293B';
const PREMIUM_MUTED = '#64748B';
const ACCENT_TEAL = '#14B8A6';
const ACCENT_AMBER = '#F59E0B';
const ACCENT_EMERALD = '#10B981';

const CATEGORIES = [
  { key: 'all', label: 'All', icon: 'view-grid' },
  { key: 'beverage', label: 'Beverages', icon: 'bottle-soda' },
  { key: 'food', label: 'Food', icon: 'food-apple' },
  { key: 'pharma', label: 'Pharma', icon: 'pill' },
  { key: 'personal-care', label: 'Personal Care', icon: 'face-woman-shimmer' },
];

export default function CatalogScreen({ navigation }: any) {
  const dispatch = useDispatch();
  const { items: products, loading, selectedCategory } = useSelector((state: RootState) => state.products);
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredProducts, setFilteredProducts] = useState(products);

  useEffect(() => { loadProducts(); }, []);
  useEffect(() => { filterProducts(); }, [searchQuery, selectedCategory, products]);

  const loadProducts = async () => {
    dispatch(setLoading(true));
    try {
      const allProducts = await productService.getProducts();
      dispatch(setProducts(allProducts));
    } catch (error) {
      console.error('Error loading products:', error);
    }
  };

  const filterProducts = () => {
    let filtered = products;
    if (selectedCategory && selectedCategory !== 'all') {
      filtered = filtered.filter((p) => p.category === selectedCategory);
    }
    if (searchQuery) {
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.sku.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    setFilteredProducts(filtered);
  };

  const handleCategoryPress = (category: string) => {
    dispatch(setSelectedCategory(category === 'all' ? null : category));
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Browse Catalog</Text>
        <Text style={styles.headerSubtitle}>{products.length} products available</Text>
      </View>

      <View style={styles.searchBar}>
        <MaterialCommunityIcons name="magnify" size={20} color={PREMIUM_MUTED} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search by name or SKU"
          placeholderTextColor={PREMIUM_MUTED}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        {searchQuery ? (
          <TouchableOpacity onPress={() => setSearchQuery('')}>
            <MaterialCommunityIcons name="close-circle" size={18} color={PREMIUM_MUTED} />
          </TouchableOpacity>
        ) : null}
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesScroll} contentContainerStyle={{ paddingHorizontal: 8, gap: 8 }}>
        {CATEGORIES.map((cat) => (
          <TouchableOpacity
            key={cat.key}
            style={[styles.categoryButton, selectedCategory === cat.key && styles.activeCat]}
            onPress={() => handleCategoryPress(cat.key)}
            activeOpacity={0.85}
          >
            <MaterialCommunityIcons name={cat.icon as any} size={16} color={selectedCategory === cat.key ? PREMIUM_SURFACE : PREMIUM_MUTED} />
            <Text style={[styles.categoryText, selectedCategory === cat.key && styles.activeCatText]}>{cat.label}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={PREMIUM_NAVY} />
        </View>
      ) : (
        <FlatList
          data={filteredProducts}
          numColumns={2}
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.productCard}
              onPress={() => navigation.navigate('ProductDetails', { product: item })}
              activeOpacity={0.9}
            >
              <View style={styles.productImage}>
                <MaterialCommunityIcons name="package-variant-closed" size={36} color={PREMIUM_NAVY + '40'} />
              </View>
              <Text style={styles.productName} numberOfLines={2}>{item.name}</Text>
              <Text style={styles.productSku}>SKU: {item.sku}</Text>
              <View style={styles.productFooter}>
                <Text style={styles.price}>${item.price.toFixed(2)}</Text>
                <TouchableOpacity style={styles.addBtn} onPress={() => navigation.navigate('ProductDetails', { product: item })} activeOpacity={0.8}>
                  <MaterialCommunityIcons name="plus" size={18} color={PREMIUM_SURFACE} />
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          )}
          keyExtractor={(item) => item.id}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <MaterialCommunityIcons name="package-variant-closed" size={56} color="#CBD5E1" />
              <Text style={styles.emptyText}>No products found</Text>
              <Text style={styles.emptySubtext}>Try a different search or category</Text>
            </View>
          }
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: PREMIUM_BG },
  header: { paddingHorizontal: 16, paddingTop: 8, paddingBottom: 12 },
  headerTitle: { fontSize: 24, fontWeight: '800', color: PREMIUM_TEXT, letterSpacing: -0.5 },
  headerSubtitle: { fontSize: 13, color: PREMIUM_MUTED, marginTop: 2, fontWeight: '500' },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: PREMIUM_SURFACE,
    borderRadius: 14,
    paddingHorizontal: 14,
    marginHorizontal: 16,
    marginBottom: 12,
    height: 48,
    shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 10, shadowOffset: { width: 0, height: 4 },
    elevation: 2,
    gap: 10,
  },
  searchInput: { flex: 1, fontSize: 14, color: PREMIUM_TEXT, fontWeight: '500' },
  categoriesScroll: { marginBottom: 12, height: 48 },
  categoryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 24,
    backgroundColor: PREMIUM_SURFACE,
    gap: 6,
    shadowColor: '#000', shadowOpacity: 0.03, shadowRadius: 6, shadowOffset: { width: 0, height: 2 },
    elevation: 1,
  },
  categoryText: { fontSize: 12, fontWeight: '700', color: PREMIUM_MUTED },
  activeCat: { backgroundColor: PREMIUM_NAVY },
  activeCatText: { color: PREMIUM_SURFACE },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  listContent: { paddingHorizontal: 10, paddingVertical: 8, paddingBottom: 24 },
  row: { justifyContent: 'space-between', marginBottom: 10, paddingHorizontal: 6 },
  productCard: {
    width: '48%',
    backgroundColor: PREMIUM_SURFACE,
    borderRadius: 18,
    padding: 12,
    marginBottom: 10,
    shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 12, shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  productImage: {
    width: '100%',
    height: 110,
    backgroundColor: '#F1F5F9',
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  productName: { fontSize: 13, fontWeight: '700', color: PREMIUM_TEXT, marginBottom: 4, lineHeight: 18 },
  productSku: { fontSize: 10, color: PREMIUM_MUTED, marginBottom: 10, fontWeight: '500' },
  productFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  price: { fontSize: 16, fontWeight: '800', color: PREMIUM_NAVY, letterSpacing: -0.3 },
  addBtn: {
    width: 34,
    height: 34,
    backgroundColor: PREMIUM_NAVY,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: PREMIUM_NAVY,
    shadowOpacity: 0.3,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', minHeight: 350 },
  emptyText: { fontSize: 15, color: PREMIUM_MUTED, marginTop: 16, fontWeight: '600' },
  emptySubtext: { fontSize: 12, color: '#94A3B8', marginTop: 4 },
});
