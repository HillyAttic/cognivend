import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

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
              style={[styles.dateButton, dateRange === range && styles.activeDateButton]}
              onPress={() => setDateRange(range)}
            >
              <Text style={[styles.dateButtonText, dateRange === range && styles.activeDateButtonText]}>
                {range.charAt(0).toUpperCase() + range.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Key Metrics */}
        <View style={styles.metricsGrid}>
          <View style={styles.metricCard}>
            <View style={styles.metricIcon}>
              <MaterialCommunityIcons name="cash-multiple" size={24} color="#0052CC" />
            </View>
            <Text style={styles.metricValue}>$48.5k</Text>
            <Text style={styles.metricLabel}>Total Revenue</Text>
            <Text style={styles.metricChange}>+12% from last month</Text>
          </View>
          <View style={styles.metricCard}>
            <View style={styles.metricIcon}>
              <MaterialCommunityIcons name="package-multiple" size={24} color="#2D5F2E" />
            </View>
            <Text style={styles.metricValue}>328</Text>
            <Text style={styles.metricLabel}>Total Orders</Text>
            <Text style={styles.metricChange}>+8% from last month</Text>
          </View>
        </View>

        {/* Sales Trend Chart */}
        <View style={styles.section}>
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
            <View key={index} style={styles.categoryRow}>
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
            { label: 'Orders Delivered On Time', value: '94%', color: '#2D5F2E' },
            { label: 'Customer Satisfaction', value: '4.8/5', color: '#FF9800' },
            { label: 'Average Order Value', value: '$148', color: '#0052CC' },
            { label: 'Return Rate', value: '2.3%', color: '#FF6B35' },
          ].map((item, index) => (
            <View key={index} style={styles.summaryRow}>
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
  container: { flex: 1, backgroundColor: '#F5F7FA' },
  scrollContent: { paddingHorizontal: 16, paddingVertical: 12 },
  filterContainer: { flexDirection: 'row', gap: 8, marginBottom: 20 },
  dateButton: { flex: 1, paddingVertical: 8, borderRadius: 6, backgroundColor: '#E8E8E8', alignItems: 'center' },
  activeDateButton: { backgroundColor: '#0052CC' },
  dateButtonText: { fontSize: 12, fontWeight: '600', color: '#666' },
  activeDateButtonText: { color: '#FFFFFF' },
  metricsGrid: { flexDirection: 'row', gap: 12, marginBottom: 24 },
  metricCard: { flex: 1, backgroundColor: '#FFFFFF', borderRadius: 12, padding: 16, alignItems: 'center' },
  metricIcon: { width: 40, height: 40, backgroundColor: '#E8F0FE', borderRadius: 8, justifyContent: 'center', alignItems: 'center', marginBottom: 12 },
  metricValue: { fontSize: 18, fontWeight: '700', color: '#000', marginBottom: 4 },
  metricLabel: { fontSize: 12, color: '#666', marginBottom: 4 },
  metricChange: { fontSize: 10, color: '#2D5F2E' },
  section: { marginBottom: 24 },
  sectionTitle: { fontSize: 16, fontWeight: '600', color: '#000', marginBottom: 12 },
  chartContainer: { backgroundColor: '#FFFFFF', borderRadius: 12, padding: 16, flexDirection: 'row' },
  chartYAxis: { width: 40, justifyContent: 'space-between', marginRight: 12 },
  yAxisLabel: { fontSize: 10, color: '#999', textAlign: 'right' },
  chartContent: { flex: 1 },
  barsContainer: { flexDirection: 'row', justifyContent: 'space-around', alignItems: 'flex-end', height: 150 },
  barWrapper: { alignItems: 'center', flex: 1 },
  bar: { width: '60%', backgroundColor: '#0052CC', borderRadius: 4, marginBottom: 8 },
  barLabel: { fontSize: 10, color: '#666' },
  categoryRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF', borderRadius: 8, padding: 12, marginBottom: 10 },
  categoryInfo: { width: 120 },
  categoryName: { fontSize: 12, fontWeight: '600', color: '#000' },
  categoryValue: { fontSize: 11, color: '#999', marginTop: 2 },
  categoryBar: { flex: 1, height: 6, backgroundColor: '#E0E0E0', borderRadius: 3, marginHorizontal: 12, overflow: 'hidden' },
  categoryFill: { height: '100%', backgroundColor: '#0052CC', borderRadius: 3 },
  categoryPercent: { width: 40, textAlign: 'right', fontSize: 11, fontWeight: '600', color: '#000' },
  summaryRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF', borderRadius: 8, padding: 12, marginBottom: 10 },
  summaryIcon: { width: 36, height: 36, borderRadius: 8, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  summaryDot: { width: 8, height: 8, borderRadius: 4 },
  summaryLabel: { flex: 1, fontSize: 12, color: '#666', fontWeight: '500' },
  summaryValue: { fontSize: 13, fontWeight: '700' },
  exportButton: { flexDirection: 'row', backgroundColor: '#0052CC', borderRadius: 8, height: 48, justifyContent: 'center', alignItems: 'center', gap: 8, marginVertical: 20 },
  exportButtonText: { color: '#FFFFFF', fontWeight: '600' },
});
