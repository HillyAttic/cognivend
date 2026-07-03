import React, { useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSelector, useDispatch } from 'react-redux';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { RootState } from '../../store';
import { setOrders, setLoading } from '../../store/slices/orderSlice';
import orderService from '../../services/orderService';

const PREMIUM_NAVY = '#0F2167';
const PREMIUM_SURFACE = '#FFFFFF';
const PREMIUM_BG = '#F8FAFC';
const PREMIUM_TEXT = '#1E293B';
const PREMIUM_MUTED = '#64748B';
const ACCENT_TEAL = '#14B8A6';
const ACCENT_EMERALD = '#10B981';
const ACCENT_AMBER = '#F59E0B';
const ACCENT_ROSE = '#EF4444';

export default function OrderHistoryScreen() {
  const dispatch = useDispatch();
  const { items: orders, loading } = useSelector((state: RootState) => state.orders);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    dispatch(setLoading(true));
    try {
      const allOrders = await orderService.getAllOrders();
      dispatch(setOrders(allOrders));
    } catch (error) {
      console.error('Error loading orders:', error);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered': return ACCENT_EMERALD;
      case 'shipped': return ACCENT_TEAL;
      case 'pending': return ACCENT_AMBER;
      case 'cancelled': return ACCENT_ROSE;
      default: return PREMIUM_MUTED;
    }
  };

  const getStatusBg = (status: string) => {
    switch (status) {
      case 'delivered': return '#E0F5E8';
      case 'shipped': return '#E0F7FA';
      case 'pending': return '#FFF4E6';
      case 'cancelled': return '#FEE2E2';
      default: return '#F5F5F5';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'delivered': return 'check-circle';
      case 'shipped': return 'truck';
      case 'pending': return 'clock-outline';
      case 'cancelled': return 'close-circle';
      default: return 'help-circle-outline';
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={PREMIUM_NAVY} />
        </View>
      ) : orders.length === 0 ? (
        <View style={styles.emptyContainer}>
          <MaterialCommunityIcons name="inbox-outline" size={72} color={PREMIUM_MUTED} />
          <Text style={styles.emptyText}>No orders yet</Text>
        </View>
      ) : (
        <FlatList
          data={orders}
          renderItem={({ item }) => {
            const statusColor = getStatusColor(item.status);
            const statusBg = getStatusBg(item.status);
            const statusIcon = getStatusIcon(item.status);
            return (
              <View style={[styles.orderCard, { borderLeftColor: statusColor }]}>
                <View style={styles.orderHeader}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.orderNumber}>{item.orderNumber}</Text>
                    <Text style={styles.orderDate}>{new Date(item.createdAt).toLocaleDateString()}</Text>
                  </View>
                  <View style={[styles.statusBadge, { backgroundColor: statusBg }]}>
                    <MaterialCommunityIcons name={statusIcon} size={14} color={statusColor} />
                    <Text style={[styles.statusText, { color: statusColor }]}>{item.status.toUpperCase()}</Text>
                  </View>
                </View>
                <View style={styles.orderBody}>
                  <Text style={styles.itemsCount}>{item.items.length} items</Text>
                  <Text style={styles.orderAmount}>${item.totalAmount.toFixed(2)}</Text>
                </View>
              </View>
            );
          }}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          onEndReached={loadOrders}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: PREMIUM_BG },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyText: { fontSize: 16, color: PREMIUM_MUTED, marginTop: 16, fontWeight: '600' },
  listContent: { paddingHorizontal: 16, paddingVertical: 12 },
  orderCard: {
    backgroundColor: PREMIUM_SURFACE,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  orderHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 },
  orderNumber: { fontSize: 14, fontWeight: '700', color: PREMIUM_TEXT },
  orderDate: { fontSize: 12, color: PREMIUM_MUTED, marginTop: 2 },
  statusBadge: {
    flexDirection: 'row',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    gap: 6,
    alignItems: 'center',
  },
  statusText: { fontSize: 11, fontWeight: '700' },
  orderBody: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  itemsCount: { fontSize: 13, color: PREMIUM_MUTED, fontWeight: '500' },
  orderAmount: { fontSize: 18, fontWeight: '700', color: PREMIUM_NAVY },
});
