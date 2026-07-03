import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const PREMIUM_NAVY = '#0F2167';
const PREMIUM_SURFACE = '#FFFFFF';
const PREMIUM_BG = '#F8FAFC';
const PREMIUM_TEXT = '#1E293B';
const PREMIUM_MUTED = '#64748B';
const ACCENT_TEAL = '#14B8A6';
const ACCENT_EMERALD = '#10B981';
const ACCENT_AMBER = '#F59E0B';
const ACCENT_ROSE = '#EF4444';

const MOCK_ORDERS = [
  { id: '1', orderNumber: '#ORD-00001', retailer: 'Metro Mart Downtown', items: 45, amount: 2450.75, status: 'pending', date: '2024-07-02' },
  { id: '2', orderNumber: '#ORD-00002', retailer: 'Sparkle Superstore', items: 28, amount: 1850.50, status: 'processing', date: '2024-07-02' },
  { id: '3', orderNumber: '#ORD-00003', retailer: 'Green Valley Organic', items: 12, amount: 890.25, status: 'ready', date: '2024-07-01' },
  { id: '4', orderNumber: '#ORD-00004', retailer: 'Downtown Retail', items: 56, amount: 3220.00, status: 'shipped', date: '2024-06-30' },
  { id: '5', orderNumber: '#ORD-00005', retailer: 'City Store', items: 34, amount: 2150.80, status: 'delivered', date: '2024-06-28' },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case 'pending': return { bg: '#FFF4E6', color: ACCENT_AMBER, icon: 'clock-outline' };
    case 'processing': return { bg: '#E0E7FF', color: PREMIUM_NAVY, icon: 'sync' };
    case 'ready': return { bg: '#E0F5E8', color: ACCENT_EMERALD, icon: 'check-circle-outline' };
    case 'shipped': return { bg: '#E0F7FA', color: ACCENT_TEAL, icon: 'truck' };
    case 'delivered': return { bg: '#E0F5E8', color: ACCENT_EMERALD, icon: 'check' };
    default: return { bg: '#F5F5F5', color: PREMIUM_MUTED, icon: 'help-circle-outline' };
  }
};

export default function OrderManagementScreen() {
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredOrders = MOCK_ORDERS.filter((order) => {
    const matchesStatus = filterStatus === 'all' || order.status === filterStatus;
    const matchesSearch =
      order.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.retailer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.searchBar}>
        <MaterialCommunityIcons name="magnify" size={20} color={PREMIUM_MUTED} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search order or retailer"
          placeholderTextColor={PREMIUM_MUTED}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filtersScroll}>
        {['all', 'pending', 'processing', 'ready', 'shipped', 'delivered'].map((status) => (
          <TouchableOpacity
            key={status}
            style={[
              styles.filterPill,
              filterStatus === status ? styles.filterPillActive : styles.filterPillInactive,
            ]}
            onPress={() => setFilterStatus(status)}
          >
            <Text
              style={[
                styles.filterPillText,
                filterStatus === status && styles.filterPillTextActive,
              ]}
            >
              {status === 'all' ? 'All Orders' : status.charAt(0).toUpperCase() + status.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <FlatList
        data={filteredOrders}
        renderItem={({ item }) => {
          const statusInfo = getStatusColor(item.status);
          return (
            <View style={styles.orderCard}>
              <View style={styles.orderHeader}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.orderNumber}>{item.orderNumber}</Text>
                  <Text style={styles.retailerName}>{item.retailer}</Text>
                </View>
                <View style={[styles.statusBadge, { backgroundColor: statusInfo.bg }]}>
                  <MaterialCommunityIcons name={statusInfo.icon} size={14} color={statusInfo.color} />
                  <Text style={[styles.statusText, { color: statusInfo.color }]}>{item.status}</Text>
                </View>
              </View>

              <View style={styles.orderDetails}>
                <View style={styles.detailItem}>
                  <MaterialCommunityIcons name="package-variant" size={16} color={PREMIUM_MUTED} />
                  <Text style={styles.detailText}>{item.items} items</Text>
                </View>
                <View style={styles.detailItem}>
                  <MaterialCommunityIcons name="calendar-today" size={16} color={PREMIUM_MUTED} />
                  <Text style={styles.detailText}>{item.date}</Text>
                </View>
              </View>

              <View style={styles.orderFooter}>
                <Text style={styles.amount}>${item.amount.toFixed(2)}</Text>
                <TouchableOpacity style={styles.viewButton}>
                  <Text style={styles.viewButtonText}>View Details</Text>
                </TouchableOpacity>
              </View>
            </View>
          );
        }}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        scrollEnabled={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: PREMIUM_BG },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: PREMIUM_SURFACE,
    borderRadius: 14,
    paddingHorizontal: 16,
    margin: 16,
    height: 48,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  searchInput: { flex: 1, marginLeft: 12, fontSize: 14, color: PREMIUM_TEXT },
  filtersScroll: { paddingHorizontal: 12, marginBottom: 8, height: 44 },
  filterPill: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 24,
    marginHorizontal: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 2,
  },
  filterPillInactive: { backgroundColor: PREMIUM_SURFACE },
  filterPillActive: { backgroundColor: PREMIUM_NAVY },
  filterPillText: { fontSize: 12, fontWeight: '600', color: PREMIUM_MUTED },
  filterPillTextActive: { color: PREMIUM_SURFACE },
  listContent: { paddingHorizontal: 16, paddingTop: 8, paddingBottom: 24 },
  orderCard: {
    backgroundColor: PREMIUM_SURFACE,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: PREMIUM_NAVY,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  orderHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 },
  orderNumber: { fontSize: 14, fontWeight: '700', color: PREMIUM_TEXT },
  retailerName: { fontSize: 12, color: PREMIUM_MUTED, marginTop: 2 },
  statusBadge: {
    flexDirection: 'row',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    gap: 6,
    alignItems: 'center',
  },
  statusText: { fontSize: 11, fontWeight: '700', textTransform: 'capitalize' },
  orderDetails: { flexDirection: 'row', gap: 16, marginBottom: 12, paddingBottom: 12, borderBottomWidth: 1, borderBottomColor: '#F1F5F9' },
  detailItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  detailText: { fontSize: 12, color: PREMIUM_MUTED },
  orderFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  amount: { fontSize: 16, fontWeight: '700', color: PREMIUM_NAVY },
  viewButton: { paddingHorizontal: 14, paddingVertical: 7, borderRadius: 10, borderWidth: 1, borderColor: PREMIUM_NAVY },
  viewButtonText: { fontSize: 11, fontWeight: '700', color: PREMIUM_NAVY },
});
