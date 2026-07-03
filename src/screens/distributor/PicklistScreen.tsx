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

const MOCK_PICKLISTS = [
  {
    id: '1',
    orderNumber: '#ORD-00001',
    status: 'active',
    itemsTotal: 12,
    itemsPicked: 8,
    items: [
      { sku: 'CV-10029', name: 'Alpha Soda 500ml', qty: 24, picked: 20 },
      { sku: 'FD-44321', name: 'ProBar Granola 24ct', qty: 36, picked: 30 },
      { sku: 'PC-11003', name: 'HydraSan Gel 1L', qty: 12, picked: 12 },
      { sku: 'PH-99211', name: 'Antiseptic 80pk', qty: 6, picked: 6 },
    ],
  },
  {
    id: '2',
    orderNumber: '#ORD-00002',
    status: 'pending',
    itemsTotal: 8,
    itemsPicked: 0,
    items: [
      { sku: 'BV-88390', name: 'Sparkle Mist Water 330ml', qty: 48, picked: 0 },
      { sku: 'PH-77122', name: 'VitaComplex Daily 100ct', qty: 12, picked: 0 },
    ],
  },
];

export default function PicklistScreen() {
  const [activePicklist, setActivePicklist] = useState(MOCK_PICKLISTS[0]);
  const [scannedItem, setScannedItem] = useState('');

  const handleScanItem = () => {
    if (scannedItem) {
      setScannedItem('');
    }
  };

  const completionPercent = (activePicklist.itemsPicked / activePicklist.itemsTotal) * 100;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Active Picklist */}
        <View style={styles.headerCard}>
          <View>
            <Text style={styles.picklistLabel}>Active Picklist</Text>
            <Text style={styles.orderNumber}>{activePicklist.orderNumber}</Text>
          </View>
          <View style={[styles.statusBadge, { backgroundColor: activePicklist.status === 'active' ? ACCENT_EMERALD + '15' : ACCENT_AMBER + '15' }]}>
            <Text style={[styles.statusText, { color: activePicklist.status === 'active' ? ACCENT_EMERALD : ACCENT_AMBER }]}>
              {activePicklist.status.toUpperCase()}
            </Text>
          </View>
        </View>

        {/* Progress Bar */}
        <View style={styles.progressCard}>
          <View style={styles.progressHeader}>
            <Text style={styles.progressLabel}>Items Picked</Text>
            <Text style={styles.progressPercentText}>{Math.round(completionPercent)}%</Text>
          </View>
          <View style={styles.progressBarBg}>
            <View style={[styles.progressFill, { width: `${completionPercent}%` }]} />
          </View>
          <Text style={styles.progressText}>{activePicklist.itemsPicked} / {activePicklist.itemsTotal} items</Text>
        </View>

        {/* Barcode Scanner */}
        <View style={styles.scannerSection}>
          <Text style={styles.sectionTitle}>Scan Items</Text>
          <View style={styles.scannerInput}>
            <MaterialCommunityIcons name="barcode-scan" size={22} color={PREMIUM_NAVY} />
            <TextInput
              style={styles.scanInput}
              placeholder="Scan barcode or enter SKU"
              placeholderTextColor={PREMIUM_MUTED}
              value={scannedItem}
              onChangeText={setScannedItem}
              autoFocus
            />
            {scannedItem ? (
              <TouchableOpacity onPress={() => setScannedItem('')}>
                <MaterialCommunityIcons name="close-circle" size={20} color={PREMIUM_MUTED} />
              </TouchableOpacity>
            ) : null}
          </View>
          <TouchableOpacity style={styles.scanButton} onPress={handleScanItem} activeOpacity={0.85}>
            <MaterialCommunityIcons name="qrcode-scan" size={20} color="#FFFFFF" />
            <Text style={styles.scanButtonText}>Scan / Confirm</Text>
          </TouchableOpacity>
        </View>

        {/* Picklist Items */}
        <View style={styles.itemsSection}>
          <Text style={styles.sectionTitle}>Picklist Items</Text>
          <FlatList
            data={activePicklist.items}
            renderItem={({ item }) => {
              const pickPercent = (item.picked / item.qty) * 100;
              return (
                <View style={styles.itemCard}>
                  <View style={styles.itemHeader}>
                    <View>
                      <Text style={styles.itemSku}>{item.sku}</Text>
                      <Text style={styles.itemName}>{item.name}</Text>
                    </View>
                    <View style={[styles.checkmark, pickPercent === 100 && styles.checkmarkDone]}>
                      {pickPercent === 100 && <MaterialCommunityIcons name="check" size={16} color="#FFFFFF" />}
                    </View>
                  </View>
                  <View style={styles.itemQuantity}>
                    <View style={styles.qtyBox}>
                      <Text style={styles.qtyLabel}>Required</Text>
                      <Text style={styles.qtyValue}>{item.qty}</Text>
                    </View>
                    <View style={styles.qtyBox}>
                      <Text style={styles.qtyLabel}>Picked</Text>
                      <Text style={[styles.qtyValue, pickPercent === 100 && styles.qtyValueDone]}>{item.picked}</Text>
                    </View>
                  </View>
                  <View style={styles.itemProgress}>
                    <View style={styles.progressBarSmall}>
                      <View style={[styles.progressFillSmall, { width: `${pickPercent}%` }]} />
                    </View>
                    <Text style={styles.progressPercent}>{Math.round(pickPercent)}%</Text>
                  </View>
                </View>
              );
            }}
            keyExtractor={(item) => item.sku}
            scrollEnabled={false}
          />
        </View>

        {/* Complete Picklist Button */}
        {completionPercent === 100 && (
          <TouchableOpacity style={styles.completeButton} activeOpacity={0.85}>
            <MaterialCommunityIcons name="check-circle" size={20} color="#FFFFFF" />
            <Text style={styles.completeButtonText}>Complete Picklist</Text>
          </TouchableOpacity>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: PREMIUM_BG },
  scrollContent: { paddingHorizontal: 16, paddingVertical: 16, paddingBottom: 32 },
  headerCard: {
    backgroundColor: PREMIUM_SURFACE,
    borderRadius: 16,
    padding: 18,
    marginBottom: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  picklistLabel: { fontSize: 12, color: PREMIUM_MUTED, fontWeight: '600', marginBottom: 4 },
  orderNumber: { fontSize: 24, fontWeight: '800', color: PREMIUM_TEXT, letterSpacing: -0.5 },
  statusBadge: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 10 },
  statusText: { fontSize: 11, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 0.5 },
  progressCard: {
    backgroundColor: PREMIUM_SURFACE,
    borderRadius: 16,
    padding: 18,
    marginBottom: 20,
    shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 12, shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  progressHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  progressLabel: { fontSize: 13, color: PREMIUM_MUTED, fontWeight: '600' },
  progressPercentText: { fontSize: 14, fontWeight: '800', color: PREMIUM_NAVY },
  progressBarBg: { height: 8, backgroundColor: '#E2E8F0', borderRadius: 4, marginBottom: 8, overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: PREMIUM_NAVY, borderRadius: 4 },
  progressText: { fontSize: 12, fontWeight: '600', color: PREMIUM_TEXT },
  scannerSection: { marginBottom: 24 },
  sectionTitle: { fontSize: 16, fontWeight: '800', color: PREMIUM_TEXT, marginBottom: 12 },
  scannerInput: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: PREMIUM_SURFACE,
    borderRadius: 14,
    paddingHorizontal: 14,
    marginBottom: 12,
    height: 50,
    shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 10, shadowOffset: { width: 0, height: 4 },
    elevation: 2,
    gap: 10,
  },
  scanInput: { flex: 1, fontSize: 14, color: PREMIUM_TEXT, fontWeight: '500' },
  scanButton: {
    flexDirection: 'row',
    backgroundColor: PREMIUM_NAVY,
    borderRadius: 14,
    height: 52,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    shadowColor: PREMIUM_NAVY,
    shadowOpacity: 0.3,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  scanButtonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
  itemsSection: { marginBottom: 24 },
  itemCard: {
    backgroundColor: PREMIUM_SURFACE,
    borderRadius: 16,
    padding: 14,
    marginBottom: 12,
    shadowColor: '#000', shadowOpacity: 0.03, shadowRadius: 8, shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },
  itemHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 },
  itemSku: { fontSize: 10, color: PREMIUM_MUTED, fontWeight: '700' },
  itemName: { fontSize: 13, fontWeight: '700', color: PREMIUM_TEXT, marginTop: 2 },
  checkmark: { width: 32, height: 32, backgroundColor: '#E2E8F0', borderRadius: 16, justifyContent: 'center', alignItems: 'center' },
  checkmarkDone: { backgroundColor: ACCENT_EMERALD },
  itemQuantity: { flexDirection: 'row', gap: 12, marginBottom: 12 },
  qtyBox: { flex: 1, backgroundColor: PREMIUM_BG, borderRadius: 10, padding: 10, alignItems: 'center' },
  qtyLabel: { fontSize: 10, color: PREMIUM_MUTED, fontWeight: '600' },
  qtyValue: { fontSize: 18, fontWeight: '800', color: PREMIUM_NAVY, marginTop: 4, letterSpacing: -0.3 },
  qtyValueDone: { color: ACCENT_EMERALD },
  itemProgress: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  progressBarSmall: { flex: 1, height: 6, backgroundColor: '#E2E8F0', borderRadius: 3, overflow: 'hidden' },
  progressFillSmall: { height: '100%', backgroundColor: PREMIUM_NAVY, borderRadius: 3 },
  progressPercent: { fontSize: 11, fontWeight: '700', color: PREMIUM_NAVY, minWidth: 30, textAlign: 'right' },
  completeButton: {
    flexDirection: 'row',
    backgroundColor: ACCENT_EMERALD,
    borderRadius: 14,
    height: 52,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    marginVertical: 24,
    shadowColor: ACCENT_EMERALD,
    shadowOpacity: 0.3,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  completeButtonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
});
