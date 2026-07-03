import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  FlatList,
  TextInput,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const MOCK_ORDERS = [
  { id: '1', orderNumber: '#ORD-00001', retailer: 'Metro Mart Downtown', items: 45, amount: 2450.75, status: 'pending', date: '2024-07-02' },
  { id: '2', orderNumber: '#ORD-00002', retailer: 'Sparkle Superstore', items: 28, amount: 1850.50, status: 'processing', date: '2024-07-02' },
  { id: '3', orderNumber: '#ORD-00003', retailer: 'Green Valley Organic', items: 12, amount: 890.25, status: 'ready', date: '2024-07-01' },
  { id: '4', orderNumber: '#ORD-00004', retailer: 'Downtown Retail', items: 56, amount: 3220.00, status: 'shipped', date: '2024-06-30' },
  { id: '5', orderNumber: '#ORD-00005', retailer: 'City Store', items: 34, amount: 2150.80, status: 'delivered', date: '2024-06-28' },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case 'pending': return { bg: '#FFF4E6', color: '#FF9800', icon: 'clock-outline' };
    case 'processing': return { bg: '#E8F0FE', color: '#0052CC', icon: 'sync' };
    case 'ready': return { bg: '#E0F5E8', color: '#2D5F2E', icon: 'check-circle-outline' };
    case 'shipped': return { bg: '#F0E8FF', color: '#6B35CC', icon: 'truck' };
    case 'delivered': return { bg: '#E8F8F0', color: '#009688', icon: 'check' };
    default: return { bg: '#F5F5F5', color: '#666', icon: 'help-circle-outline' };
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
        <MaterialCommunityIcons name="magnify" size={20} color="#999" />
        <TextInput
          style={styles.searchInput}
          placeholder="Search order or retailer"
          placeholderTextColor="#999"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filtersScroll}>
        {['all', 'pending', 'processing', 'ready', 'shipped', 'delivered'].map((status) => (
          <TouchableOpacity
            key={status}
            style={[styles.filterButton, filterStatus === status && styles.activeFilter]}
            onPress={() => setFilterStatus(status)}
          >
            <Text style={[styles.filterText, filterStatus === status && styles.activeFilterText]}>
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
                <View>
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
                  <MaterialCommunityIcons name="package-multiple" size={16} color="#999" />
                  <Text style={styles.detailText}>{item.items} items</Text>
                </View>
                <View style={styles.detailItem}>
                  <MaterialCommunityIcons name="calendar-today" size={16} color="#999" />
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
  container: { flex: 1, backgroundColor: '#F5F7FA' },
  searchBar: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF', borderRadius: 8, paddingHorizontal: 12, margin: 12, height: 44 },
  searchInput: { flex: 1, marginLeft: 8, fontSize: 14, color: '#000' },
  filtersScroll: { paddingHorizontal: 8, marginVertical: 12, height: 40 },
  filterButton: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 20, marginHorizontal: 4, backgroundColor: '#E8E8E8' },
  filterText: { fontSize: 12, fontWeight: '600', color: '#666' },
  activeFilter: { backgroundColor: '#0052CC' },
  activeFilterText: { color: '#FFFFFF' },
  listContent: { paddingHorizontal: 12, paddingVertical: 8, paddingBottom: 20 },
  orderCard: { backgroundColor: '#FFFFFF', borderRadius: 12, padding: 16, marginBottom: 12, borderLeftWidth: 4, borderLeftColor: '#0052CC' },
  orderHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 },
  orderNumber: { fontSize: 14, fontWeight: '700', color: '#000' },
  retailerName: { fontSize: 12, color: '#666', marginTop: 2 },
  statusBadge: { flexDirection: 'row', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6, gap: 4, alignItems: 'center' },
  statusText: { fontSize: 11, fontWeight: '600', textTransform: 'capitalize' },
  orderDetails: { flexDirection: 'row', gap: 16, marginBottom: 12, paddingBottom: 12, borderBottomWidth: 1, borderBottomColor: '#F0F0F0' },
  detailItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  detailText: { fontSize: 12, color: '#666' },
  orderFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  amount: { fontSize: 16, fontWeight: '700', color: '#0052CC' },
  viewButton: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 6, borderWidth: 1, borderColor: '#0052CC' },
  viewButtonText: { fontSize: 11, fontWeight: '600', color: '#0052CC' },
});
