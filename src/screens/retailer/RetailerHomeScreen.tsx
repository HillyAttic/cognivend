import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs';
import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '../../store';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

const PREMIUM_NAVY = '#0F2167';
const PREMIUM_SURFACE = '#FFFFFF';
const PREMIUM_BG = '#F8FAFC';
const PREMIUM_TEXT = '#1E293B';
const PREMIUM_MUTED = '#64748B';
const ACCENT_TEAL = '#14B8A6';
const ACCENT_AMBER = '#F59E0B';
const ACCENT_EMERALD = '#10B981';

export default function RetailerHomeScreen({ navigation }: any) {
  const user = useSelector((state: RootState) => state.auth.user);
  const orders = useSelector((state: RootState) => state.orders.items);
  const cart = useSelector((state: RootState) => state.cart);
  const tabBarHeight = useBottomTabBarHeight();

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

        {/* Outstanding Balance */}
        <View style={styles.balanceCard}>
          <View style={styles.balanceLeft}>
            <View style={styles.balanceHeader}>
              <MaterialCommunityIcons name="wallet" size={16} color="#FFFFFFAA" />
              <Text style={styles.balanceLabel}>Outstanding Balance</Text>
            </View>
            <Text style={styles.balanceAmount}>$1,240</Text>
            <Text style={styles.balanceDue}>Due in 4 days (Sep 28)</Text>
          </View>
          <TouchableOpacity style={styles.payButton} activeOpacity={0.9}>
            <Text style={styles.payButtonText}>Pay Now</Text>
          </TouchableOpacity>
        </View>

        {/* Browse Card */}
        <TouchableOpacity style={styles.browseCard} onPress={() => navigation.navigate('Catalog')} activeOpacity={0.9}>
          <View style={styles.browseIconBg}>
            <MaterialCommunityIcons name="shopping-outline" size={28} color={PREMIUM_NAVY} />
          </View>
          <View style={styles.browseContent}>
            <Text style={styles.browseTitle}>Browse & Order</Text>
            <Text style={styles.browseSubtitle}>2,400+ SKUs available for your store</Text>
          </View>
          <MaterialCommunityIcons name="arrow-right" size={22} color={PREMIUM_NAVY} />
        </TouchableOpacity>

        {/* Active Schemes */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Active Schemes</Text>
          <TouchableOpacity>
            <Text style={styles.viewAll}>View All</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.schemeCard}>
          <View style={styles.schemeBadge}>
            <Text style={styles.schemeBadgeText}>VOLUME BONUS</Text>
          </View>
          <Text style={styles.schemeTitle}>Buy 10 cases of beverages, get 2 free</Text>
          <View style={styles.schemeFooter}>
            <View style={styles.schemeDateRow}>
              <MaterialCommunityIcons name="calendar-clock" size={14} color="#FFFFFFAA" />
              <Text style={styles.schemeDate}>Valid until Oct 05</Text>
            </View>
            <MaterialCommunityIcons name="information" size={18} color="#FFFFFF" />
          </View>
        </View>

        {/* Recent Orders */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recent Orders</Text>
          <TouchableOpacity>
            <Text style={styles.viewAll}>History</Text>
          </TouchableOpacity>
        </View>

        {orders.length > 0 ? (
          orders.slice(0, 3).map((order) => (
            <View key={order.id} style={styles.orderCard}>
              <View style={styles.orderHeader}>
                <View>
                  <Text style={styles.orderNumber}>{order.orderNumber}</Text>
                  <Text style={styles.orderDate}>{order.createdAt}</Text>
                </View>
                <Text style={styles.orderTotal}>${order.totalAmount}</Text>
              </View>
              <View style={styles.orderFooter}>
                <View style={[styles.statusBadge, { backgroundColor: ACCENT_EMERALD + '15' }]}>
                  <Text style={[styles.statusText, { color: ACCENT_EMERALD }]}>{order.status}</Text>
                </View>
              </View>
            </View>
          ))
        ) : (
          <View style={styles.emptyState}>
            <MaterialCommunityIcons name="inbox-outline" size={48} color="#CBD5E1" />
            <Text style={styles.emptyStateText}>No orders yet</Text>
          </View>
        )}

        {/* Quick Stats */}
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>${cart.totalAmount.toFixed(2)}</Text>
            <Text style={styles.statLabel}>Cart Value</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{orders.length}</Text>
            <Text style={styles.statLabel}>Total Orders</Text>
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
  balanceCard: {
    backgroundColor: PREMIUM_NAVY,
    borderRadius: 20,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: PREMIUM_NAVY,
    shadowOpacity: 0.25,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 6 },
    elevation: 5,
  },
  balanceLeft: { flex: 1 },
  balanceHeader: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 6 },
  balanceLabel: { fontSize: 12, color: '#FFFFFFAA', fontWeight: '600' },
  balanceAmount: { fontSize: 30, fontWeight: '800', color: '#FFFFFF', letterSpacing: -1 },
  balanceDue: { fontSize: 12, color: '#FFFFFFAA', marginTop: 4, fontWeight: '500' },
  payButton: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    paddingHorizontal: 20,
    paddingVertical: 10,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
  },
  payButtonText: { color: PREMIUM_NAVY, fontWeight: '800', fontSize: 13 },
  browseCard: {
    backgroundColor: PREMIUM_SURFACE,
    borderRadius: 18,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  browseIconBg: {
    width: 52,
    height: 52,
    backgroundColor: '#E0E7FF',
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  browseContent: { flex: 1 },
  browseTitle: { fontSize: 15, fontWeight: '800', color: PREMIUM_TEXT },
  browseSubtitle: { fontSize: 12, color: PREMIUM_MUTED, marginTop: 2, fontWeight: '500' },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, marginTop: 4 },
  sectionTitle: { fontSize: 16, fontWeight: '800', color: PREMIUM_TEXT },
  viewAll: { fontSize: 12, color: PREMIUM_NAVY, fontWeight: '700' },
  schemeCard: {
    backgroundColor: ACCENT_EMERALD,
    borderRadius: 18,
    padding: 18,
    marginBottom: 20,
    shadowColor: ACCENT_EMERALD,
    shadowOpacity: 0.2,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  schemeBadge: {
    backgroundColor: '#FFFFFF',
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
    alignSelf: 'flex-start',
    marginBottom: 10,
  },
  schemeBadgeText: { fontSize: 10, fontWeight: '800', color: ACCENT_EMERALD, letterSpacing: 0.5 },
  schemeTitle: { fontSize: 15, fontWeight: '700', color: '#FFFFFF', lineHeight: 22 },
  schemeFooter: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 12 },
  schemeDateRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  schemeDate: { fontSize: 12, color: '#FFFFFFCC', fontWeight: '500' },
  orderCard: {
    backgroundColor: PREMIUM_SURFACE,
    borderRadius: 16,
    padding: 16,
    marginBottom: 10,
    borderLeftWidth: 4,
    borderLeftColor: PREMIUM_NAVY,
    shadowColor: '#000',
    shadowOpacity: 0.03,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },
  orderHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  orderNumber: { fontSize: 14, fontWeight: '700', color: PREMIUM_TEXT },
  orderDate: { fontSize: 12, color: PREMIUM_MUTED, marginTop: 2 },
  orderTotal: { fontSize: 16, fontWeight: '800', color: PREMIUM_NAVY, letterSpacing: -0.3 },
  orderFooter: { alignItems: 'flex-start' },
  statusBadge: { borderRadius: 6, paddingHorizontal: 10, paddingVertical: 4 },
  statusText: { fontSize: 11, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 0.5 },
  emptyState: { alignItems: 'center', justifyContent: 'center', paddingVertical: 40 },
  emptyStateText: { fontSize: 14, color: PREMIUM_MUTED, marginTop: 12, fontWeight: '600' },
  statsContainer: { flexDirection: 'row', gap: 12, marginTop: 8 },
  statCard: {
    flex: 1,
    backgroundColor: PREMIUM_SURFACE,
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  statValue: { fontSize: 20, fontWeight: '800', color: PREMIUM_NAVY, letterSpacing: -0.3 },
  statLabel: { fontSize: 12, color: PREMIUM_MUTED, marginTop: 4, fontWeight: '600' },
});
