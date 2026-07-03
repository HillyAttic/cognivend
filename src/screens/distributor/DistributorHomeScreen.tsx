import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs';
import { useSelector, useDispatch } from 'react-redux';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { RootState } from '../../store';
import { setDashboardData, setLoading } from '../../store/slices/dashboardSlice';

const { width } = Dimensions.get('window');

const PREMIUM_NAVY = '#0F2167';
const PREMIUM_SURFACE = '#FFFFFF';
const PREMIUM_BG = '#F8FAFC';
const PREMIUM_TEXT = '#1E293B';
const PREMIUM_MUTED = '#64748B';
const ACCENT_TEAL = '#14B8A6';
const ACCENT_AMBER = '#F59E0B';
const ACCENT_ROSE = '#EF4444';
const ACCENT_EMERALD = '#10B981';

export default function DistributorHomeScreen({ navigation }: any) {
  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.auth.user);
  const { metrics, topSalesReps, loading } = useSelector((state: RootState) => state.dashboard);
  const tabBarHeight = useBottomTabBarHeight();

  useEffect(() => { loadDashboardData(); }, []);

  const loadDashboardData = async () => {
    dispatch(setLoading(true));
    setTimeout(() => {
      dispatch(setDashboardData({
        metrics: {
          totalOrders: 156,
          totalRevenue: 45680.50,
          avgOrderValue: 292.69,
          pendingOrders: 12,
          deliveredToday: 28,
          salesTarget: 50000,
          salesAchieved: 45680.50,
          outstandingBalance: 8540.25,
        },
        topSalesReps: [
          { id: '1', name: 'John Smith', sales: 12500, target: 15000, orders: 45 },
          { id: '2', name: 'Sarah Johnson', sales: 11200, target: 12000, orders: 38 },
          { id: '3', name: 'Mike Davis', sales: 9800, target: 10000, orders: 32 },
        ],
      }));
      dispatch(setLoading(false));
    }, 500);
  };

  const StatBox = ({ icon, value, label, color, bg }: any) => (
    <View style={[styles.statBox, { borderTopColor: color }]}>
      <View style={[styles.statIconContainer, { backgroundColor: bg }]}>
        <MaterialCommunityIcons name={icon} size={22} color={color} />
      </View>
      <Text style={[styles.statValue, { color }]}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <ScrollView
        contentContainerStyle={[styles.scrollContent, { paddingBottom: 32 + tabBarHeight }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Good Morning,</Text>
            <Text style={styles.userName}>{user?.name}</Text>
            <Text style={styles.subGreeting}>{user?.companyName}</Text>
          </View>
          <TouchableOpacity onPress={() => navigation.navigate('Profile')} style={styles.avatarBtn}>
            <View style={styles.avatar}>
              <MaterialCommunityIcons name="account" size={24} color={PREMIUM_NAVY} />
            </View>
          </TouchableOpacity>
        </View>

        {/* Quick Stats */}
        <View style={styles.statsGrid}>
          <StatBox icon="shopping" value={metrics.totalOrders} label="Total Orders" color={PREMIUM_NAVY} bg="#E0E7FF" />
          <StatBox icon="currency-usd" value={`$${(metrics.totalRevenue / 1000).toFixed(1)}k`} label="Revenue" color={ACCENT_TEAL} bg="#CCFBF1" />
          <StatBox icon="chart-line" value={`$${metrics.avgOrderValue.toFixed(0)}`} label="Avg Order" color={ACCENT_AMBER} bg="#FEF3C7" />
          <StatBox icon="truck-delivery" value={metrics.deliveredToday} label="Delivered" color={ACCENT_EMERALD} bg="#D1FAE5" />
        </View>

        {/* Sales Target */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Monthly Sales Target</Text>
          <View style={styles.targetCard}>
            <View style={styles.targetHeader}>
              <Text style={styles.targetLabel}>Progress</Text>
              <Text style={styles.targetPercentage}>{Math.round((metrics.salesAchieved / metrics.salesTarget) * 100)}%</Text>
            </View>
            <View style={styles.progressBarBg}>
              <View
                style={[
                  styles.progressBarFill,
                  { width: `${Math.min((metrics.salesAchieved / metrics.salesTarget) * 100, 100)}%` },
                ]}
              />
            </View>
            <View style={styles.targetFooter}>
              <Text style={styles.targetAmount}>${metrics.salesAchieved.toFixed(2)}</Text>
              <Text style={styles.targetGoal}>Goal: ${metrics.salesTarget.toFixed(2)}</Text>
            </View>
          </View>
        </View>

        {/* Pending Orders Alert */}
        {metrics.pendingOrders > 0 && (
          <TouchableOpacity style={styles.alertCard} onPress={() => navigation.navigate('Orders')} activeOpacity={0.85}>
            <View style={[styles.alertIcon, { backgroundColor: '#FEF3C7' }]}>
              <MaterialCommunityIcons name="alert-circle" size={22} color={ACCENT_AMBER} />
            </View>
            <View style={styles.alertContent}>
              <Text style={styles.alertTitle}>Pending Orders</Text>
              <Text style={styles.alertMessage}>{metrics.pendingOrders} orders awaiting your attention</Text>
            </View>
            <MaterialCommunityIcons name="chevron-right" size={22} color={PREMIUM_MUTED} />
          </TouchableOpacity>
        )}

        {/* Top Sales Reps */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Top Performers</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Sales')}>
              <Text style={styles.viewAll}>View All</Text>
            </TouchableOpacity>
          </View>
          {topSalesReps.map((rep, index) => (
            <View key={rep.id} style={styles.repCard}>
              <View style={[styles.repRank, { backgroundColor: index === 0 ? '#FFD70020' : '#E0E7FF' }]}>
                <Text style={[styles.repRankText, { color: index === 0 ? ACCENT_AMBER : PREMIUM_NAVY }]}>#{index + 1}</Text>
              </View>
              <View style={styles.repInfo}>
                <Text style={styles.repName}>{rep.name}</Text>
                <Text style={styles.repStats}>{rep.orders} orders • ${rep.sales.toLocaleString()}</Text>
              </View>
              <View style={styles.repProgress}>
                <Text style={styles.repPercent}>{Math.round((rep.sales / rep.target) * 100)}%</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.actionsGrid}>
            <TouchableOpacity style={styles.actionButton} onPress={() => navigation.navigate('OrderManagement')} activeOpacity={0.85}>
              <View style={[styles.actionIconBg, { backgroundColor: '#E0E7FF' }]}>
                <MaterialCommunityIcons name="package-variant" size={26} color={PREMIUM_NAVY} />
              </View>
              <Text style={styles.actionLabel}>Orders</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton} onPress={() => navigation.navigate('Warehouse')} activeOpacity={0.85}>
              <View style={[styles.actionIconBg, { backgroundColor: '#CCFBF1' }]}>
                <MaterialCommunityIcons name="clipboard-list" size={26} color={ACCENT_TEAL} />
              </View>
              <Text style={styles.actionLabel}>Picklist</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton} onPress={() => navigation.navigate('Sales')} activeOpacity={0.85}>
              <View style={[styles.actionIconBg, { backgroundColor: '#FEF3C7' }]}>
                <MaterialCommunityIcons name="account-multiple" size={26} color={ACCENT_AMBER} />
              </View>
              <Text style={styles.actionLabel}>Team</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton} onPress={() => navigation.navigate('Reports')} activeOpacity={0.85}>
              <View style={[styles.actionIconBg, { backgroundColor: '#FEE2E2' }]}>
                <MaterialCommunityIcons name="chart-bar" size={26} color={ACCENT_ROSE} />
              </View>
              <Text style={styles.actionLabel}>Reports</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: PREMIUM_BG },
  scrollContent: { paddingHorizontal: 16, paddingVertical: 16, paddingBottom: 32 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24 },
  greeting: { fontSize: 14, color: PREMIUM_MUTED, fontWeight: '500' },
  userName: { fontSize: 22, fontWeight: '800', color: PREMIUM_TEXT, letterSpacing: -0.5, marginTop: 2 },
  subGreeting: { fontSize: 13, color: PREMIUM_MUTED, marginTop: 2 },
  avatarBtn: { marginTop: 4 },
  avatar: { width: 48, height: 48, backgroundColor: '#E0E7FF', borderRadius: 16, justifyContent: 'center', alignItems: 'center' },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 24 },
  statBox: {
    width: (width - 42) / 2,
    backgroundColor: PREMIUM_SURFACE,
    borderRadius: 16,
    padding: 14,
    alignItems: 'flex-start',
    borderTopWidth: 3,
    shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 10, shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  statIconContainer: { width: 40, height: 40, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginBottom: 10 },
  statValue: { fontSize: 20, fontWeight: '800', marginBottom: 4, letterSpacing: -0.3 },
  statLabel: { fontSize: 11, color: PREMIUM_MUTED, fontWeight: '600' },
  section: { marginBottom: 24 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: PREMIUM_TEXT },
  viewAll: { fontSize: 12, color: PREMIUM_NAVY, fontWeight: '700' },
  targetCard: {
    backgroundColor: PREMIUM_SURFACE,
    borderRadius: 16,
    padding: 18,
    shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 12, shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  targetHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 14 },
  targetLabel: { fontSize: 13, color: PREMIUM_MUTED, fontWeight: '600' },
  targetPercentage: { fontSize: 18, fontWeight: '800', color: PREMIUM_NAVY },
  progressBarBg: { height: 8, backgroundColor: '#E2E8F0', borderRadius: 4, marginBottom: 14, overflow: 'hidden' },
  progressBarFill: { height: '100%', backgroundColor: PREMIUM_NAVY, borderRadius: 4 },
  targetFooter: { flexDirection: 'row', justifyContent: 'space-between' },
  targetAmount: { fontSize: 15, fontWeight: '800', color: PREMIUM_NAVY },
  targetGoal: { fontSize: 12, color: PREMIUM_MUTED, fontWeight: '600' },
  alertCard: {
    flexDirection: 'row',
    backgroundColor: PREMIUM_SURFACE,
    borderRadius: 16,
    padding: 14,
    alignItems: 'center',
    marginBottom: 24,
    shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 10, shadowOffset: { width: 0, height: 4 },
    elevation: 2,
    borderLeftWidth: 4, borderLeftColor: ACCENT_AMBER,
  },
  alertIcon: { width: 44, height: 44, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  alertContent: { flex: 1 },
  alertTitle: { fontSize: 14, fontWeight: '700', color: PREMIUM_TEXT },
  alertMessage: { fontSize: 12, color: PREMIUM_MUTED, marginTop: 2 },
  repCard: {
    flexDirection: 'row',
    backgroundColor: PREMIUM_SURFACE,
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    alignItems: 'center',
    shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 8, shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },
  repRank: { width: 36, height: 36, borderRadius: 10, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  repRankText: { fontSize: 12, fontWeight: '800' },
  repInfo: { flex: 1 },
  repName: { fontSize: 14, fontWeight: '700', color: PREMIUM_TEXT },
  repStats: { fontSize: 11, color: PREMIUM_MUTED, marginTop: 2, fontWeight: '500' },
  repProgress: { backgroundColor: '#E0E7FF', paddingHorizontal: 12, paddingVertical: 5, borderRadius: 8 },
  repPercent: { fontSize: 12, fontWeight: '800', color: PREMIUM_NAVY },
  actionsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  actionButton: {
    width: (width - 42) / 2,
    backgroundColor: PREMIUM_SURFACE,
    borderRadius: 16,
    padding: 18,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 10, shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  actionIconBg: { width: 52, height: 52, borderRadius: 16, justifyContent: 'center', alignItems: 'center', marginBottom: 10 },
  actionLabel: { fontSize: 13, fontWeight: '700', color: PREMIUM_TEXT },
});
