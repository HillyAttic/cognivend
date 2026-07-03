import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Dimensions,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

const PREMIUM_NAVY = '#0F2167';
const PREMIUM_SURFACE = '#FFFFFF';
const PREMIUM_BG = '#F8FAFC';
const PREMIUM_TEXT = '#1E293B';
const PREMIUM_MUTED = '#64748B';
const ACCENT_TEAL = '#14B8A6';
const ACCENT_AMBER = '#F59E0B';

const ROLES = [
  {
    id: 'retailer',
    title: 'Retailer',
    description: 'Browse & order products',
    icon: 'shopping-outline',
    color: ACCENT_TEAL,
  },
  {
    id: 'distributor',
    title: 'Distributor Admin',
    description: 'Manage orders & inventory',
    icon: 'view-dashboard-outline',
    color: ACCENT_AMBER,
  },
];

export default function RoleSelectionScreen({ navigation }: any) {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.title}>Distributor Core OS</Text>
          <Text style={styles.subtitle}>Select your role to continue</Text>
        </View>

        <View style={styles.rolesContainer}>
          {ROLES.map((role) => (
            <TouchableOpacity
              key={role.id}
              style={[styles.roleCard, { borderTopColor: role.color }]}
              onPress={() => navigation.navigate('Login', { role: role.id })}
              activeOpacity={0.8}
            >
              <View style={styles.cardTop}>
                <View style={[styles.iconContainer, { backgroundColor: role.color }]}>
                  <MaterialCommunityIcons name={role.icon} size={32} color="#FFFFFF" />
                </View>
              </View>
              <Text style={styles.roleTitle}>{role.title}</Text>
              <Text style={styles.roleDescription}>{role.description}</Text>
              <View style={styles.cardBottom}>
                <MaterialCommunityIcons name="arrow-right" size={22} color={role.color} />
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Don&apos;t have an account?</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Register')}>
            <Text style={styles.signupLink}>Create one now</Text>
          </TouchableOpacity>
        </View>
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
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingVertical: 40,
  },
  header: {
    marginBottom: 40,
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: PREMIUM_NAVY,
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 16,
    color: PREMIUM_MUTED,
    textAlign: 'center',
  },
  rolesContainer: {
    gap: 16,
    marginBottom: 40,
  },
  roleCard: {
    backgroundColor: PREMIUM_SURFACE,
    borderRadius: 18,
    padding: 24,
    borderTopWidth: 4,
    shadowColor: '#0F2167',
    shadowOpacity: 0.06,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  cardTop: {
    marginBottom: 16,
  },
  iconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  roleTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: PREMIUM_TEXT,
    marginBottom: 4,
  },
  roleDescription: {
    fontSize: 14,
    color: PREMIUM_MUTED,
    marginBottom: 12,
  },
  cardBottom: {
    alignItems: 'flex-end',
  },
  footer: {
    alignItems: 'center',
    marginTop: 'auto',
  },
  footerText: {
    fontSize: 14,
    color: PREMIUM_MUTED,
    marginBottom: 8,
  },
  signupLink: {
    fontSize: 14,
    color: PREMIUM_NAVY,
    fontWeight: '600',
  },
});
