import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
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

export default function ReportsScreen() {
  const [dateRange, setDateRange] = useState('month');

  const chartData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    values: [4200, 3800, 5200, 4600, 6100, 5800, 7200],
  };

  const maxValue = Math.max(...chartData.values);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Date Range Filter */}
        <View style={styles.filterContainer}>
          {['week', 'month', 'quarter', 'year'].map((range) => (
            <TouchableOpacity
              key={range}
              style={[
                styles.filterPill,
                dateRange === range ? styles.filterPillActive : styles.filterPillInactive,
              ]}
              onPress={() => setDateRange(range)}
            >
              <Text
                style={[
                  styles.filterPillText,
                  dateRange === range && styles.filterPillTextActive,
                ]}
              >
                {range.charAt(0).toUpperCase() + range.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Key Metrics */}
        <View style={styles.metricsGrid}>
          <View style={styles.metricCard}>
            <View style={[styles.metricIcon, { backgroundColor: '#E0E7FF' }]}>
              <MaterialCommunityIcons name="cash-multiple" size={24} color={PREMIUM_NAVY} />
            </View>
            <Text style={styles.metricValue}>$48.5k</Text>
            <Text style={styles.metricLabel}>Total Revenue</Text>
            <Text style={[styles.metricChange, { color: ACCENT_EMERALD }]}>+12% from last month</Text>
          </View>
          <View style={styles.metricCard}>
            <View style={[styles.metricIcon, { backgroundColor: '#E0F5E8' }]}>
              <MaterialCommunityIcons name="package-variant" size={24} color={ACCENT_EMERALD} />
            </View>
            <Text style={styles.metricValue}>328</Text>
            <Text style={styles.metricLabel}>Total Orders</Text>
            <Text style={[styles.metricChange, { color: ACCENT_EMERALD }]}>+8% from last month</Text>
          </View>
        </View>

        {/* Sales Trend Chart */}
        <View style={styles.chartCard}>
          <Text style={styles.sectionTitle}>Sales Trend</Text>
          <View style={styles.chartContainer}>
            <View style={styles.chartYAxis}>
              <Text style={styles.yAxisLabel}>${Math.round(maxValue)}</Text>
              <Text style={styles.yAxisLabel}>${Math.round(maxValue / 2)}</Text>
              <Text style={styles.yAxisLabel}>$0</Text>
            </View>
            <View style={styles.chartContent}>
              <View style={styles.barsContainer}>
                {chartData.values.map((value, index) => (
                  <View key={index} style={styles.barWrapper}>
                    <View
                      style={[
                        styles.bar,
                        { height: `${(value / maxValue) * 100}%` },
                      ]}
                    />
                    <Text style={styles.barLabel}>{chartData.labels[index]}</Text>
                  </View>
                ))}
              </View>
            </View>
          </View>
        </View>

        {/* Top Categories */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Top Product Categories</Text>
          {[
            { name: 'Beverages', sales: 18500, percent: 38 },
            { name: 'Pharmaceuticals', sales: 12800, percent: 26 },
            { name: 'Food & Snacks', sales: 10200, percent: 21 },
            { name: 'Personal Care', sales: 6800, percent: 14 },
          ].map((category, index) => (
            <View key={index} style={styles.categoryCard}>
              <View style={styles.categoryInfo}>
                <Text style={styles.categoryName}>{category.name}</Text>
                <Text style={styles.categoryValue}>${category.sales.toLocaleString()}</Text>
              </View>
              <View style={styles.categoryBar}>
                <View
                  style={[
                    styles.categoryFill,
                    { width: `${category.percent}%` },
                  ]}
                />
              </View>
              <Text style={styles.categoryPercent}>{category.percent}%</Text>
            </View>
          ))}
        </View>

        {/* Performance Summary */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Performance Summary</Text>
          {[
            { label: 'Orders Delivered On Time', value: '94%', color: ACCENT_EMERALD },
            { label: 'Customer Satisfaction', value: '4.8/5', color: ACCENT_AMBER },
            { label: 'Average Order Value', value: '$148', color: PREMIUM_NAVY },
            { label: 'Return Rate', value: '2.3%', color: ACCENT_ROSE },
          ].map((item, index) => (
            <View key={index} style={styles.summaryCard}>
              <View style={[styles.summaryIcon, { backgroundColor: item.color + '15' }]}>
                <View style={[styles.summaryDot, { backgroundColor: item.color }]} />
              </View>
              <Text style={styles.summaryLabel}>{item.label}</Text>
              <Text style={[styles.summaryValue, { color: item.color }]}>{item.value}</Text>
            </View>
          ))}
        </View>

        {/* Export Button */}
        <TouchableOpacity style={styles.exportButton}>
          <MaterialCommunityIcons name="download" size={20} color="#FFFFFF" />
          <Text style={styles.exportButtonText}>Export Report</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: PREMIUM_BG },
  scrollContent: { paddingHorizontal: 16, paddingVertical: 12 },
  filterContainer: { flexDirection: 'row', gap: 8, marginBottom: 20 },
  filterPill: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 24,
    alignItems: 'center',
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
  metricsGrid: { flexDirection: 'row', gap: 12, marginBottom: 24 },
  metricCard: {
    flex: 1,
    backgroundColor: PREMIUM_SURFACE,
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  metricIcon: { width: 48, height: 48, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginBottom: 12 },
  metricValue: { fontSize: 18, fontWeight: '700', color: PREMIUM_TEXT, marginBottom: 4 },
  metricLabel: { fontSize: 12, color: PREMIUM_MUTED, marginBottom: 4 },
  metricChange: { fontSize: 10, fontWeight: '600' },
  chartCard: {
    backgroundColor: PREMIUM_SURFACE,
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  section: { marginBottom: 24 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: PREMIUM_TEXT, marginBottom: 12 },
  chartContainer: { flexDirection: 'row' },
  chartYAxis: { width: 40, justifyContent: 'space-between', marginRight: 12 },
  yAxisLabel: { fontSize: 10, color: PREMIUM_MUTED, textAlign: 'right' },
  chartContent: { flex: 1 },
  barsContainer: { flexDirection: 'row', justifyContent: 'space-around', alignItems: 'flex-end', height: 150 },
  barWrapper: { alignItems: 'center', flex: 1 },
  bar: { width: '55%', backgroundColor: PREMIUM_NAVY, borderRadius: 6, marginBottom: 8 },
  barLabel: { fontSize: 10, color: PREMIUM_MUTED, fontWeight: '500' },
  categoryCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: PREMIUM_SURFACE,
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  categoryInfo: { width: 120 },
  categoryName: { fontSize: 12, fontWeight: '700', color: PREMIUM_TEXT },
  categoryValue: { fontSize: 11, color: PREMIUM_MUTED, marginTop: 2 },
  categoryBar: { flex: 1, height: 6, backgroundColor: '#F1F5F9', borderRadius: 3, marginHorizontal: 12, overflow: 'hidden' },
  categoryFill: { height: '100%', backgroundColor: PREMIUM_NAVY, borderRadius: 3 },
  categoryPercent: { width: 40, textAlign: 'right', fontSize: 11, fontWeight: '700', color: PREMIUM_TEXT },
  summaryCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: PREMIUM_SURFACE,
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  summaryIcon: { width: 40, height: 40, borderRadius: 10, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  summaryDot: { width: 10, height: 10, borderRadius: 5 },
  summaryLabel: { flex: 1, fontSize: 13, color: PREMIUM_MUTED, fontWeight: '600' },
  summaryValue: { fontSize: 14, fontWeight: '700' },
  exportButton: {
    flexDirection: 'row',
    backgroundColor: PREMIUM_NAVY,
    borderRadius: 14,
    height: 52,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
    marginVertical: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
  exportButtonText: { color: '#FFFFFF', fontWeight: '700', fontSize: 15 },
});
