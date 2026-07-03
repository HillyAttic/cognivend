import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  FlatList,
  Dimensions,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

const SALES_REPS = [
  { id: '1', name: 'John Smith', region: 'North District', sales: 12500, target: 15000, orders: 45, status: 'active', lastOrder: '2024-07-02' },
  { id: '2', name: 'Sarah Johnson', region: 'Central Zone', sales: 11200, target: 12000, orders: 38, status: 'active', lastOrder: '2024-07-02' },
  { id: '3', name: 'Mike Davis', region: 'South Area', sales: 9800, target: 10000, orders: 32, status: 'active', lastOrder: '2024-07-01' },
  { id: '4', name: 'Emily Brown', region: 'East Region', sales: 8500, target: 10000, orders: 28, status: 'active', lastOrder: '2024-06-30' },
  { id: '5', name: 'Alex Chen', region: 'West Zone', sales: 7200, target: 9000, orders: 22, status: 'inactive', lastOrder: '2024-06-25' },
];

export default function SalesTeamScreen() {
  const [sortBy, setSortBy] = React.useState('sales');

  const sortedReps = [...SALES_REPS].sort((a, b) => {
    if (sortBy === 'sales') return b.sales - a.sales;
    if (sortBy === 'orders') return b.orders - a.orders;
    return 0;
  });

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Team Stats Overview */}
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <MaterialCommunityIcons name="account-multiple" size={24} color="#0052CC" />
            <Text style={styles.statValue}>{SALES_REPS.length}</Text>
            <Text style={styles.statLabel}>Team Members</Text>
          </View>
          <View style={styles.statCard}>
            <MaterialCommunityIcons name="cash" size={24} color="#2D5F2E" />
            <Text style={styles.statValue}>${(SALES_REPS.reduce((sum, rep) => sum + rep.sales, 0) / 1000).toFixed(1)}k</Text>
            <Text style={styles.statLabel}>Total Sales</Text>
          </View>
          <View style={styles.statCard}>
            <MaterialCommunityIcons name="chart-line" size={24} color="#FF9800" />
            <Text style={styles.statValue}>{SALES_REPS.reduce((sum, rep) => sum + rep.orders, 0)}</Text>
            <Text style={styles.statLabel}>Total Orders</Text>
          </View>
        </View>

        {/* Sort Options */}
        <View style={styles.sortContainer}>
          <Text style={styles.sortLabel}>Sort By:</Text>
          <TouchableOpacity
            style={[styles.sortButton, sortBy === 'sales' && styles.activeSortButton]}
            onPress={() => setSortBy('sales')}
          >
            <Text style={[styles.sortButtonText, sortBy === 'sales' && styles.activeSortButtonText]}>Sales</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.sortButton, sortBy === 'orders' && styles.activeSortButton]}
            onPress={() => setSortBy('orders')}
          >
            <Text style={[styles.sortButtonText, sortBy === 'orders' && styles.activeSortButtonText]}>Orders</Text>
          </TouchableOpacity>
        </View>

        {/* Sales Reps List */}
        <FlatList
          data={sortedReps}
          renderItem={({ item, index }) => {
            const performance = (item.sales / item.target) * 100;
            const isActive = item.status === 'active';
            return (
              <TouchableOpacity style={styles.repCard} activeOpacity={0.7}>
                <View style={styles.repHeader}>
                  <View style={[styles.rankBadge, index === 0 && styles.topRankBadge]}>
                    <Text style={[styles.rankText, index === 0 && styles.topRankText]}>#{index + 1}</Text>
                  </View>
                  <View style={styles.repInfo}>
                    <Text style={styles.repName}>{item.name}</Text>
                    <Text style={styles.repRegion}>{item.region}</Text>
                  </View>
                  <View style={[styles.statusIndicator, { backgroundColor: isActive ? '#4CAF50' : '#999' }]} />
                </View>

                <View style={styles.repMetrics}>
                  <View style={styles.metricItem}>
                    <Text style={styles.metricLabel}>Sales</Text>
                    <Text style={styles.metricValue}>${item.sales}</Text>
                    <Text style={styles.metricTarget}>${item.target}</Text>
                  </View>
                  <View style={styles.metricItem}>
                    <Text style={styles.metricLabel}>Orders</Text>
                    <Text style={styles.metricValue}>{item.orders}</Text>
                    <Text style={styles.metricTarget}>avg $287</Text>
                  </View>
                  <View style={styles.performanceContainer}>
                    <Text style={styles.performanceLabel}>{Math.round(performance)}%</Text>
                    <View style={styles.performanceBar}>
                      <View style={[styles.performanceFill, { width: `${Math.min(performance, 100)}%` }]} />
                    </View>
                  </View>
                </View>

                <View style={styles.repFooter}>
                  <Text style={styles.lastOrder}>Last: {item.lastOrder}</Text>
                  <MaterialCommunityIcons name="chevron-right" size={20} color="#0052CC" />
                </View>
              </TouchableOpacity>
            );
          }}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FA' },
  scrollContent: { paddingHorizontal: 12, paddingVertical: 12 },
  statsContainer: { flexDirection: 'row', gap: 10, marginBottom: 20 },
  statCard: { flex: 1, backgroundColor: '#FFFFFF', borderRadius: 12, padding: 12, alignItems: 'center' },
  statValue: { fontSize: 16, fontWeight: '700', color: '#0052CC', marginTop: 8 },
  statLabel: { fontSize: 10, color: '#666', marginTop: 4, textAlign: 'center' },
  sortContainer: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 16 },
  sortLabel: { fontSize: 12, color: '#666', fontWeight: '500' },
  sortButton: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 6, backgroundColor: '#E8E8E8' },
  sortButtonText: { fontSize: 11, color: '#666', fontWeight: '500' },
  activeSortButton: { backgroundColor: '#0052CC' },
  activeSortButtonText: { color: '#FFFFFF' },
  repCard: { backgroundColor: '#FFFFFF', borderRadius: 12, padding: 16, marginBottom: 12 },
  repHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  rankBadge: { width: 40, height: 40, backgroundColor: '#E8F0FE', borderRadius: 20, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  topRankBadge: { backgroundColor: '#FFD700' },
  rankText: { fontSize: 12, fontWeight: '700', color: '#0052CC' },
  topRankText: { color: '#FF6B35' },
  repInfo: { flex: 1 },
  repName: { fontSize: 13, fontWeight: '600', color: '#000' },
  repRegion: { fontSize: 11, color: '#999', marginTop: 2 },
  statusIndicator: { width: 12, height: 12, borderRadius: 6 },
  repMetrics: { marginBottom: 12, paddingBottom: 12, borderBottomWidth: 1, borderBottomColor: '#F0F0F0' },
  metricItem: { marginBottom: 8 },
  metricLabel: { fontSize: 10, color: '#999' },
  metricValue: { fontSize: 14, fontWeight: '700', color: '#0052CC' },
  metricTarget: { fontSize: 10, color: '#999' },
  performanceContainer: { marginTop: 8 },
  performanceLabel: { fontSize: 11, fontWeight: '700', color: '#0052CC', marginBottom: 4 },
  performanceBar: { height: 6, backgroundColor: '#E0E0E0', borderRadius: 3, overflow: 'hidden' },
  performanceFill: { height: '100%', backgroundColor: '#0052CC', borderRadius: 3 },
  repFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  lastOrder: { fontSize: 11, color: '#999' },
});
