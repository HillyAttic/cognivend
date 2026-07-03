import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
  Dimensions,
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
            <View style={[styles.statIcon, { backgroundColor: '#E0E7FF' }]}>
              <MaterialCommunityIcons name="account-multiple" size={24} color={PREMIUM_NAVY} />
            </View>
            <Text style={styles.statValue}>{SALES_REPS.length}</Text>
            <Text style={styles.statLabel}>Team Members</Text>
          </View>
          <View style={styles.statCard}>
            <View style={[styles.statIcon, { backgroundColor: '#E0F5E8' }]}>
              <MaterialCommunityIcons name="cash" size={24} color={ACCENT_EMERALD} />
            </View>
            <Text style={styles.statValue}>${(SALES_REPS.reduce((sum, rep) => sum + rep.sales, 0) / 1000).toFixed(1)}k</Text>
            <Text style={styles.statLabel}>Total Sales</Text>
          </View>
          <View style={styles.statCard}>
            <View style={[styles.statIcon, { backgroundColor: '#FEF3C7' }]}>
              <MaterialCommunityIcons name="chart-line" size={24} color={ACCENT_AMBER} />
            </View>
            <Text style={styles.statValue}>{SALES_REPS.reduce((sum, rep) => sum + rep.orders, 0)}</Text>
            <Text style={styles.statLabel}>Total Orders</Text>
          </View>
        </View>

        {/* Sort Options */}
        <View style={styles.sortContainer}>
          <Text style={styles.sortLabel}>Sort By:</Text>
          <TouchableOpacity
            style={[
              styles.filterPill,
              sortBy === 'sales' ? styles.filterPillActive : styles.filterPillInactive,
            ]}
            onPress={() => setSortBy('sales')}
          >
            <Text style={[styles.filterPillText, sortBy === 'sales' && styles.filterPillTextActive]}>Sales</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.filterPill,
              sortBy === 'orders' ? styles.filterPillActive : styles.filterPillInactive,
            ]}
            onPress={() => setSortBy('orders')}
          >
            <Text style={[styles.filterPillText, sortBy === 'orders' && styles.filterPillTextActive]}>Orders</Text>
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
                  <View style={[styles.statusDot, { backgroundColor: isActive ? ACCENT_EMERALD : PREMIUM_MUTED }]} />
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
                  <MaterialCommunityIcons name="chevron-right" size={20} color={PREMIUM_NAVY} />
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
  container: { flex: 1, backgroundColor: PREMIUM_BG },
  scrollContent: { paddingHorizontal: 16, paddingVertical: 12 },
  statsContainer: { flexDirection: 'row', gap: 10, marginBottom: 20 },
  statCard: {
    flex: 1,
    backgroundColor: PREMIUM_SURFACE,
    borderRadius: 16,
    padding: 14,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  statIcon: { width: 48, height: 48, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginBottom: 10 },
  statValue: { fontSize: 16, fontWeight: '700', color: PREMIUM_NAVY, marginTop: 4 },
  statLabel: { fontSize: 10, color: PREMIUM_MUTED, marginTop: 4, textAlign: 'center', fontWeight: '500' },
  sortContainer: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 16 },
  sortLabel: { fontSize: 13, color: PREMIUM_MUTED, fontWeight: '600' },
  filterPill: {
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 24,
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
  repCard: {
    backgroundColor: PREMIUM_SURFACE,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  repHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  rankBadge: { width: 40, height: 40, backgroundColor: '#E0E7FF', borderRadius: 20, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  topRankBadge: { backgroundColor: '#FFD700' },
  rankText: { fontSize: 12, fontWeight: '700', color: PREMIUM_NAVY },
  topRankText: { color: '#B45309' },
  repInfo: { flex: 1 },
  repName: { fontSize: 14, fontWeight: '700', color: PREMIUM_TEXT },
  repRegion: { fontSize: 12, color: PREMIUM_MUTED, marginTop: 2 },
  statusDot: { width: 12, height: 12, borderRadius: 6 },
  repMetrics: { marginBottom: 12, paddingBottom: 12, borderBottomWidth: 1, borderBottomColor: '#F1F5F9' },
  metricItem: { marginBottom: 8 },
  metricLabel: { fontSize: 10, color: PREMIUM_MUTED, fontWeight: '500' },
  metricValue: { fontSize: 15, fontWeight: '700', color: PREMIUM_NAVY },
  metricTarget: { fontSize: 10, color: PREMIUM_MUTED },
  performanceContainer: { marginTop: 8 },
  performanceLabel: { fontSize: 12, fontWeight: '700', color: PREMIUM_NAVY, marginBottom: 4 },
  performanceBar: { height: 6, backgroundColor: '#F1F5F9', borderRadius: 3, overflow: 'hidden' },
  performanceFill: { height: '100%', backgroundColor: PREMIUM_NAVY, borderRadius: 3 },
  repFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  lastOrder: { fontSize: 12, color: PREMIUM_MUTED, fontWeight: '500' },
});
