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
      // Update picked quantity logic would go here
    }
  };

  const completionPercent = (activePicklist.itemsPicked / activePicklist.itemsTotal) * 100;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Active Picklist */}
        <View style={styles.picklistHeader}>
          <View>
            <Text style={styles.picklistNumber}>Active Picklist</Text>
            <Text style={styles.orderNumber}>{activePicklist.orderNumber}</Text>
          </View>
          <View style={[styles.statusBadge, { backgroundColor: activePicklist.status === 'active' ? '#E8F5E9' : '#FFF4E6' }]}>
            <Text style={[styles.statusText, { color: activePicklist.status === 'active' ? '#2D5F2E' : '#FF9800' }]}>
              {activePicklist.status.toUpperCase()}
            </Text>
          </View>
        </View>

        {/* Progress Bar */}
        <View style={styles.progressContainer}>
          <Text style={styles.progressLabel}>Items Picked</Text>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${completionPercent}%` }]} />
          </View>
          <Text style={styles.progressText}>{activePicklist.itemsPicked} / {activePicklist.itemsTotal} items</Text>
        </View>

        {/* Barcode Scanner */}
        <View style={styles.scannerSection}>
          <Text style={styles.sectionTitle}>Scan Items</Text>
          <View style={styles.scannerInput}>
            <MaterialCommunityIcons name="barcode" size={20} color="#0052CC" />
            <TextInput
              style={styles.scanInput}
              placeholder="Scan barcode or enter SKU"
              placeholderTextColor="#999"
              value={scannedItem}
              onChangeText={setScannedItem}
              autoFocus
            />
            {scannedItem ? (
              <TouchableOpacity onPress={() => setScannedItem('')}>
                <MaterialCommunityIcons name="close" size={20} color="#999" />
              </TouchableOpacity>
            ) : null}
          </View>
          <TouchableOpacity style={styles.scanButton} onPress={handleScanItem}>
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
          <TouchableOpacity style={styles.completeButton}>
            <MaterialCommunityIcons name="check-circle" size={20} color="#FFFFFF" />
            <Text style={styles.completeButtonText}>Complete Picklist</Text>
          </TouchableOpacity>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FA' },
  scrollContent: { paddingHorizontal: 16, paddingVertical: 12 },
  picklistHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  picklistNumber: { fontSize: 12, color: '#999', marginBottom: 4 },
  orderNumber: { fontSize: 18, fontWeight: '700', color: '#000' },
  statusBadge: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12 },
  statusText: { fontSize: 11, fontWeight: '600', textTransform: 'capitalize' },
  progressContainer: { backgroundColor: '#FFFFFF', borderRadius: 12, padding: 16, marginBottom: 20 },
  progressLabel: { fontSize: 12, color: '#666', marginBottom: 8 },
  progressBar: { height: 8, backgroundColor: '#E0E0E0', borderRadius: 4, marginBottom: 8, overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: '#2D5F2E', borderRadius: 4 },
  progressText: { fontSize: 12, fontWeight: '600', color: '#000' },
  scannerSection: { marginBottom: 24 },
  sectionTitle: { fontSize: 14, fontWeight: '600', color: '#000', marginBottom: 12 },
  scannerInput: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF', borderRadius: 8, paddingHorizontal: 12, marginBottom: 12, height: 44 },
  scanInput: { flex: 1, marginHorizontal: 8, fontSize: 14, color: '#000' },
  scanButton: { flexDirection: 'row', backgroundColor: '#0052CC', borderRadius: 8, height: 48, justifyContent: 'center', alignItems: 'center', gap: 8 },
  scanButtonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
  itemsSection: { marginBottom: 24 },
  itemCard: { backgroundColor: '#FFFFFF', borderRadius: 12, padding: 12, marginBottom: 12 },
  itemHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 },
  itemSku: { fontSize: 10, color: '#999', fontWeight: '600' },
  itemName: { fontSize: 12, fontWeight: '600', color: '#000', marginTop: 2 },
  checkmark: { width: 32, height: 32, backgroundColor: '#E0E0E0', borderRadius: 16, justifyContent: 'center', alignItems: 'center' },
  checkmarkDone: { backgroundColor: '#2D5F2E' },
  itemQuantity: { flexDirection: 'row', gap: 12, marginBottom: 12 },
  qtyBox: { flex: 1, backgroundColor: '#F5F7FA', borderRadius: 8, padding: 8, alignItems: 'center' },
  qtyLabel: { fontSize: 10, color: '#999' },
  qtyValue: { fontSize: 16, fontWeight: '700', color: '#0052CC', marginTop: 2 },
  qtyValueDone: { color: '#2D5F2E' },
  itemProgress: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  progressBarSmall: { flex: 1, height: 6, backgroundColor: '#E0E0E0', borderRadius: 3, overflow: 'hidden' },
  progressFillSmall: { height: '100%', backgroundColor: '#0052CC', borderRadius: 3 },
  progressPercent: { fontSize: 10, fontWeight: '600', color: '#0052CC', minWidth: 30, textAlign: 'right' },
  completeButton: { flexDirection: 'row', backgroundColor: '#2D5F2E', borderRadius: 8, height: 48, justifyContent: 'center', alignItems: 'center', gap: 8, marginVertical: 24 },
  completeButtonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
});
