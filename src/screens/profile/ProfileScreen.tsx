import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs';
import { useSelector, useDispatch } from 'react-redux';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { RootState } from '../../store';
import { logout } from '../../store/slices/authSlice';

const PREMIUM_NAVY = '#0F2167';
const PREMIUM_SURFACE = '#FFFFFF';
const PREMIUM_BG = '#F8FAFC';
const PREMIUM_TEXT = '#1E293B';
const PREMIUM_MUTED = '#64748B';
const ACCENT_ROSE = '#EF4444';

export default function ProfileScreen({ navigation }: any) {
  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.auth.user);
  const tabBarHeight = useBottomTabBarHeight();

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure?', [
      { text: 'Cancel' },
      { text: 'Logout', onPress: () => dispatch(logout()), style: 'destructive' },
    ]);
  };

  const renderIconCircle = (iconName: string) => (
    <View style={styles.iconCircle}>
      <MaterialCommunityIcons name={iconName as any} size={20} color={PREMIUM_NAVY} />
    </View>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={[styles.scrollContent, { paddingBottom: 32 + tabBarHeight }]}>
        <View style={styles.profileHeader}>
          <View style={styles.avatar}>
            <MaterialCommunityIcons name="account" size={40} color={PREMIUM_SURFACE} />
          </View>
          <Text style={styles.name}>{user?.name}</Text>
          <Text style={styles.email}>{user?.email}</Text>
          <View style={styles.roleBadge}>
            <Text style={styles.roleText}>
              {user?.role.toUpperCase().replace(/-/g, ' ')}
            </Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Company Details</Text>
          <View style={styles.card}>
            <View style={styles.infoRow}>
              {renderIconCircle('store-outline')}
              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>Company Name</Text>
                <Text style={styles.infoValue}>{user?.companyName}</Text>
              </View>
            </View>
            <View style={styles.divider} />
            <View style={styles.infoRow}>
              {renderIconCircle('phone-outline')}
              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>Phone</Text>
                <Text style={styles.infoValue}>{user?.phone}</Text>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account</Text>
          <View style={styles.card}>
            <TouchableOpacity style={styles.menuItem}>
              {renderIconCircle('lock-outline')}
              <Text style={styles.menuText}>Change Password</Text>
              <MaterialCommunityIcons name="chevron-right" size={20} color={PREMIUM_MUTED} />
            </TouchableOpacity>
            <View style={styles.divider} />
            <TouchableOpacity style={styles.menuItem}>
              {renderIconCircle('bell-outline')}
              <Text style={styles.menuText}>Notifications</Text>
              <MaterialCommunityIcons name="chevron-right" size={20} color={PREMIUM_MUTED} />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Support</Text>
          <View style={styles.card}>
            <TouchableOpacity style={styles.menuItem}>
              {renderIconCircle('help-circle-outline')}
              <Text style={styles.menuText}>Help & Support</Text>
              <MaterialCommunityIcons name="chevron-right" size={20} color={PREMIUM_MUTED} />
            </TouchableOpacity>
            <View style={styles.divider} />
            <TouchableOpacity style={styles.menuItem}>
              {renderIconCircle('file-document-outline')}
              <Text style={styles.menuText}>Terms & Conditions</Text>
              <MaterialCommunityIcons name="chevron-right" size={20} color={PREMIUM_MUTED} />
            </TouchableOpacity>
          </View>
        </View>

        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <MaterialCommunityIcons name="logout" size={20} color={ACCENT_ROSE} />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: PREMIUM_BG,
  },
  scrollContent: {
    paddingBottom: 32,
  },
  profileHeader: {
    backgroundColor: PREMIUM_NAVY,
    paddingVertical: 40,
    alignItems: 'center',
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 20,
    backgroundColor: '#E0E7FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  name: {
    fontSize: 22,
    fontWeight: '700',
    color: PREMIUM_SURFACE,
    marginBottom: 4,
  },
  email: {
    fontSize: 13,
    color: PREMIUM_SURFACE,
    opacity: 0.9,
    marginBottom: 12,
  },
  roleBadge: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  roleText: {
    color: PREMIUM_SURFACE,
    fontSize: 11,
    fontWeight: '600',
  },
  section: {
    paddingHorizontal: 16,
    marginTop: 24,
  },
  sectionTitle: {
    fontSize: 11,
    fontWeight: '700',
    color: PREMIUM_MUTED,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 12,
  },
  card: {
    backgroundColor: PREMIUM_SURFACE,
    borderRadius: 16,
    paddingVertical: 8,
    paddingHorizontal: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(15, 33, 103, 0.08)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    gap: 12,
  },
  infoContent: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 12,
    color: PREMIUM_MUTED,
  },
  infoValue: {
    fontSize: 14,
    color: PREMIUM_TEXT,
    fontWeight: '500',
    marginTop: 2,
  },
  divider: {
    height: 1,
    backgroundColor: '#F1F5F9',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    gap: 12,
  },
  menuText: {
    flex: 1,
    fontSize: 14,
    color: PREMIUM_TEXT,
    fontWeight: '500',
  },
  logoutButton: {
    marginTop: 32,
    marginHorizontal: 16,
    flexDirection: 'row',
    height: 52,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: ACCENT_ROSE,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    backgroundColor: PREMIUM_SURFACE,
  },
  logoutText: {
    color: ACCENT_ROSE,
    fontWeight: '600',
    fontSize: 15,
  },
});
