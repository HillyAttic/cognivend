import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  Platform,
  StatusBar,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

const { width } = Dimensions.get('window');

const PREMIUM_NAVY = '#0B1740';
const PREMIUM_NAVY_DEEP = '#050B23';
const PREMIUM_NAVY_LIGHT = '#1E3A8A';
const PREMIUM_SURFACE = '#FFFFFF';
const PREMIUM_BG = '#F4F6FB';
const PREMIUM_TEXT = '#0F172A';
const PREMIUM_MUTED = '#64748B';
const PREMIUM_BORDER = '#E5E9F2';

const ACCENT_TEAL = '#0EA5A4';
const ACCENT_TEAL_DARK = '#0B7F7E';
const ACCENT_AMBER = '#F59E0B';
const ACCENT_AMBER_DARK = '#B45309';

type Role = {
  id: string;
  title: string;
  tagline: string;
  description: string;
  icon: string;
  gradient: [string, string];
  softTint: string;
  ringColor: string;
  features: string[];
  metric: { label: string; value: string };
};

const ROLES: Role[] = [
  {
    id: 'retailer',
    title: 'Retailer',
    tagline: 'For shop owners',
    description:
      'Discover products, place orders in seconds and track every delivery end-to-end.',
    icon: 'shopping-outline',
    gradient: [ACCENT_TEAL, ACCENT_TEAL_DARK],
    softTint: 'rgba(14, 165, 164, 0.10)',
    ringColor: 'rgba(14, 165, 164, 0.18)',
    features: ['Smart Catalog', 'Live Order Tracking', 'Auto Reorder'],
    metric: { label: 'Avg. order', value: '4.2 min' },
  },
  {
    id: 'distributor',
    title: 'Distributor Admin',
    tagline: 'For ops leaders',
    description:
      'Run inventory, sales teams, orders and reports from one mission control dashboard.',
    icon: 'view-dashboard-outline',
    gradient: [ACCENT_AMBER, ACCENT_AMBER_DARK],
    softTint: 'rgba(245, 158, 11, 0.10)',
    ringColor: 'rgba(245, 158, 11, 0.22)',
    features: ['Inventory OS', 'Sales Force', 'Live Reports'],
    metric: { label: 'Faster ops', value: '3.6×' },
  },
];

function RoleCard({
  role,
  index,
  onPress,
}: {
  role: Role;
  index: number;
  onPress: () => void;
}) {
  const scale = useSharedValue(1);
  const glow = useSharedValue(0);
  const entrance = useSharedValue(0);

  useEffect(() => {
    entrance.value = withDelay(
      120 + index * 110,
      withSpring(1, { stiffness: 110, damping: 16, mass: 0.9 })
    );
  }, [entrance, index]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value * entrance.value }],
    opacity: entrance.value,
  }));

  const glowStyle = useAnimatedStyle(() => ({
    opacity: glow.value,
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.975, { stiffness: 380, damping: 22 });
    glow.value = withTiming(1, { duration: 180 });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { stiffness: 280, damping: 18 });
    glow.value = withTiming(0, { duration: 280 });
  };

  return (
    <Animated.View style={[animatedStyle, { position: 'relative' }]}>
      <Animated.View
        style={[
          styles.cardGlow,
          { backgroundColor: role.gradient[0] },
          glowStyle,
        ]}
        pointerEvents="none"
      />
      <TouchableOpacity
        activeOpacity={0.9}
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        accessibilityRole="button"
        accessibilityLabel={`Select ${role.title}`}
      >
        <View style={styles.card}>
          <View style={[styles.cardAccent, { backgroundColor: role.gradient[0] }]}>
            <View
              style={[
                styles.cardAccentShine,
                { backgroundColor: role.gradient[1], opacity: 0.6 },
              ]}
            />
          </View>
          <View style={styles.cardInner}>
            <View style={[styles.iconRing, { borderColor: role.ringColor }]}>
              <View
                style={[
                  styles.iconContainer,
                  { backgroundColor: role.gradient[0] },
                ]}
              >
                <View
                  style={[
                    styles.iconContainerSheen,
                    { backgroundColor: role.gradient[1] },
                  ]}
                />
                <MaterialCommunityIcons name={role.icon} size={26} color="#FFFFFF" />
              </View>
            </View>

            <View style={styles.cardContent}>
              <View style={styles.cardHeaderRow}>
                <Text style={styles.roleTitle}>{role.title}</Text>
                <View style={[styles.tag, { backgroundColor: role.softTint }]}>
                  <Text style={[styles.tagText, { color: role.gradient[1] }]}>
                    {role.tagline}
                  </Text>
                </View>
              </View>
              <Text style={styles.roleDescription}>{role.description}</Text>

              <View style={styles.featureRow}>
                {role.features.map((feature) => (
                  <View
                    key={feature}
                    style={[styles.featureChip, { borderColor: role.ringColor }]}
                  >
                    <MaterialCommunityIcons
                      name="check-circle"
                      size={12}
                      color={role.gradient[1]}
                    />
                    <Text style={[styles.featureText, { color: role.gradient[1] }]}>
                      {feature}
                    </Text>
                  </View>
                ))}
              </View>

              <View style={styles.metricRow}>
                <View>
                  <Text style={styles.metricLabel}>{role.metric.label}</Text>
                  <Text style={[styles.metricValue, { color: role.gradient[1] }]}>
                    {role.metric.value}
                  </Text>
                </View>
                <View style={[styles.arrowCircle, { backgroundColor: role.gradient[0] }]}>
                  <MaterialCommunityIcons name="arrow-right" size={18} color="#FFFFFF" />
                </View>
              </View>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}

function FloatingOrb({
  size,
  color,
  top,
  left,
  right,
  bottom,
  delay = 0,
  duration = 7000,
}: {
  size: number;
  color: string;
  top?: number | string;
  left?: number | string;
  right?: number | string;
  bottom?: number | string;
  delay?: number;
  duration?: number;
}) {
  const drift = useSharedValue(0);

  useEffect(() => {
    drift.value = withDelay(
      delay,
      withRepeat(
        withSequence(
          withTiming(1, {
            duration: duration / 2,
            easing: Easing.inOut(Easing.quad),
          }),
          withTiming(0, {
            duration: duration / 2,
            easing: Easing.inOut(Easing.quad),
          })
        ),
        -1,
        false
      )
    );
  }, [drift, delay, duration]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: drift.value * 14 - 7 },
      { translateY: drift.value * 18 - 9 },
    ],
  }));

  return (
    <Animated.View
      style={[
        {
          position: 'absolute',
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: color,
          top: top as any,
          left: left as any,
          right: right as any,
          bottom: bottom as any,
        },
        animatedStyle,
      ]}
    />
  );
}

export default function RoleSelectionScreen({ navigation }: any) {
  const heroFade = useSharedValue(0);
  const insets = useSafeAreaInsets();

  useEffect(() => {
    heroFade.value = withTiming(1, { duration: 700, easing: Easing.out(Easing.cubic) });
  }, [heroFade]);

  const heroStyle = useAnimatedStyle(() => ({
    opacity: heroFade.value,
    transform: [{ translateY: (1 - heroFade.value) * 12 }],
  }));

  return (
    <SafeAreaView style={styles.container} edges={['left', 'right', 'bottom']}>
      <StatusBar barStyle="light-content" backgroundColor={PREMIUM_NAVY_DEEP} />
      <View
        style={[
          styles.statusBarFill,
          { height: insets.top, backgroundColor: PREMIUM_NAVY_DEEP },
        ]}
      />
      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: 40 + insets.bottom },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View style={[styles.hero, heroStyle]}>
          <View style={[styles.heroBase, { backgroundColor: PREMIUM_NAVY }]} />
          <View
            style={[
              styles.heroTint,
              { backgroundColor: PREMIUM_NAVY_LIGHT, opacity: 0.55 },
            ]}
          />
          <View
            style={[
              styles.heroTint2,
              { backgroundColor: PREMIUM_NAVY_DEEP, opacity: 0.6 },
            ]}
          />
          <FloatingOrb
            size={220}
            color="rgba(14, 165, 164, 0.35)"
            top={-90}
            right={-70}
            delay={0}
          />
          <FloatingOrb
            size={180}
            color="rgba(245, 158, 11, 0.28)"
            bottom={-80}
            left={-50}
            delay={600}
            duration={8000}
          />
          <FloatingOrb
            size={120}
            color="rgba(99, 102, 241, 0.30)"
            top={40}
            left={-30}
            delay={1200}
            duration={9000}
          />

          <View style={styles.heroTopBar}>
            <View style={styles.brandRow}>
              <View style={styles.brandMark}>
                <MaterialCommunityIcons name="lightning-bolt" size={18} color="#FFFFFF" />
              </View>
              <Text style={styles.brandText}>Congivend</Text>
            </View>
            <View style={styles.heroStatus}>
              <View style={styles.statusDot} />
              <Text style={styles.statusText}>All systems live</Text>
            </View>
          </View>

          <View style={styles.heroContent}>
            <View style={styles.badge}>
              <MaterialCommunityIcons
                name="shield-check"
                size={13}
                color="#FFFFFF"
              />
              <Text style={styles.badgeText}>Distributor Core OS</Text>
            </View>
            <Text style={styles.title}>Choose your workspace</Text>
            <Text style={styles.subtitle}>
              Pick the role that matches how you&apos;ll work today — you can switch
              anytime from settings.
            </Text>

            <View style={styles.statRow}>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>12k+</Text>
                <Text style={styles.statLabel}>Active retailers</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Text style={styles.statValue}>99.9%</Text>
                <Text style={styles.statLabel}>Uptime</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Text style={styles.statValue}>SOC 2</Text>
                <Text style={styles.statLabel}>Compliant</Text>
              </View>
            </View>
          </View>
        </Animated.View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Get started</Text>
          <Text style={styles.sectionHint}>Tap a role to continue</Text>
        </View>

        <View style={styles.rolesContainer}>
          {ROLES.map((role, idx) => (
            <RoleCard
              key={role.id}
              role={role}
              index={idx}
              onPress={() => navigation.navigate('Login', { role: role.id })}
            />
          ))}
        </View>

        <View style={styles.trustRow}>
          <View style={styles.trustItem}>
            <MaterialCommunityIcons
              name="lock-outline"
              size={14}
              color={PREMIUM_MUTED}
            />
            <Text style={styles.trustText}>256-bit encrypted</Text>
          </View>
          <View style={styles.trustItem}>
            <MaterialCommunityIcons
              name="shield-check-outline"
              size={14}
              color={PREMIUM_MUTED}
            />
            <Text style={styles.trustText}>Verified partners</Text>
          </View>
          <View style={styles.trustItem}>
            <MaterialCommunityIcons
              name="headset"
              size={14}
              color={PREMIUM_MUTED}
            />
            <Text style={styles.trustText}>24/7 support</Text>
          </View>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>New to Congivend?</Text>
          <TouchableOpacity
            onPress={() => navigation.navigate('Register')}
            style={styles.signupButton}
          >
            <Text style={styles.signupLink}>Create an account</Text>
            <MaterialCommunityIcons
              name="arrow-right"
              size={16}
              color={PREMIUM_NAVY}
            />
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
  statusBarFill: {
    width: '100%',
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingTop: 8,
  },
  hero: {
    marginTop: 16,
    marginBottom: 28,
    borderRadius: 28,
    overflow: 'hidden',
    backgroundColor: PREMIUM_NAVY,
    shadowColor: PREMIUM_NAVY,
    shadowOffset: { width: 0, height: 18 },
    shadowOpacity: 0.28,
    shadowRadius: 36,
    elevation: 12,
  },
  heroBase: {
    ...StyleSheet.absoluteFillObject,
  },
  heroTint: {
    ...StyleSheet.absoluteFillObject,
  },
  heroTint2: {
    ...StyleSheet.absoluteFillObject,
  },
  heroTopBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 22,
    paddingTop: 22,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  brandMark: {
    width: 30,
    height: 30,
    borderRadius: 9,
    backgroundColor: 'rgba(255,255,255,0.18)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.18)',
  },
  brandText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  heroStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(255,255,255,0.10)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.16)',
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#34D399',
  },
  statusText: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  heroContent: {
    paddingHorizontal: 26,
    paddingTop: 26,
    paddingBottom: 32,
    alignItems: 'center',
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(255,255,255,0.16)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.22)',
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: 0.6,
    textTransform: 'uppercase',
  },
  title: {
    fontSize: 30,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 10,
    textAlign: 'center',
    letterSpacing: -0.4,
  },
  subtitle: {
    fontSize: 14.5,
    color: 'rgba(255,255,255,0.78)',
    textAlign: 'center',
    lineHeight: 21,
    maxWidth: 300,
    marginBottom: 22,
  },
  statRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(255,255,255,0.10)',
    borderColor: 'rgba(255,255,255,0.18)',
    borderWidth: 1,
    borderRadius: 18,
    paddingVertical: 14,
    paddingHorizontal: 18,
    width: '100%',
    maxWidth: 340,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 0.1,
  },
  statLabel: {
    color: 'rgba(255,255,255,0.65)',
    fontSize: 10.5,
    fontWeight: '600',
    marginTop: 2,
    letterSpacing: 0.3,
  },
  statDivider: {
    width: 1,
    height: 26,
    backgroundColor: 'rgba(255,255,255,0.18)',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    marginBottom: 14,
    paddingHorizontal: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: PREMIUM_TEXT,
    letterSpacing: -0.2,
  },
  sectionHint: {
    fontSize: 12,
    color: PREMIUM_MUTED,
    fontWeight: '600',
  },
  rolesContainer: {
    gap: 16,
    marginBottom: 24,
  },
  cardGlow: {
    position: 'absolute',
    top: 6,
    left: 10,
    right: 10,
    bottom: -4,
    borderRadius: 26,
    opacity: 0,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 14 },
        shadowOpacity: 0.18,
        shadowRadius: 24,
      },
      android: { elevation: 6 },
    }),
  },
  card: {
    backgroundColor: PREMIUM_SURFACE,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: PREMIUM_BORDER,
    shadowColor: PREMIUM_NAVY,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 18,
    elevation: 4,
    overflow: 'hidden',
  },
  cardAccent: {
    height: 4,
    width: '100%',
    overflow: 'hidden',
  },
  cardAccentShine: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    width: '40%',
  },
  cardInner: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 18,
    gap: 14,
  },
  iconRing: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 1.5,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.18,
    shadowRadius: 8,
    elevation: 3,
  },
  iconContainerSheen: {
    position: 'absolute',
    right: -10,
    top: -10,
    width: 32,
    height: 32,
    borderRadius: 16,
    opacity: 0.45,
  },
  cardContent: {
    flex: 1,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
    gap: 8,
  },
  roleTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: PREMIUM_TEXT,
    letterSpacing: -0.2,
  },
  tag: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
  },
  tagText: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.3,
    textTransform: 'uppercase',
  },
  roleDescription: {
    fontSize: 12.5,
    color: PREMIUM_MUTED,
    lineHeight: 18,
    marginBottom: 12,
  },
  featureRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: 14,
  },
  featureChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 999,
    borderWidth: 1,
    backgroundColor: '#FFFFFF',
  },
  featureText: {
    fontSize: 10.5,
    fontWeight: '700',
    letterSpacing: 0.1,
  },
  metricRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: PREMIUM_BORDER,
  },
  metricLabel: {
    fontSize: 10.5,
    color: PREMIUM_MUTED,
    fontWeight: '600',
    letterSpacing: 0.3,
    textTransform: 'uppercase',
    marginBottom: 2,
  },
  metricValue: {
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: -0.2,
  },
  arrowCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 3,
  },
  trustRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: PREMIUM_SURFACE,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: PREMIUM_BORDER,
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginBottom: 20,
  },
  trustItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  trustText: {
    fontSize: 11.5,
    color: PREMIUM_MUTED,
    fontWeight: '600',
  },
  footer: {
    alignItems: 'center',
    marginTop: 4,
  },
  footerText: {
    fontSize: 13.5,
    color: PREMIUM_MUTED,
    marginBottom: 8,
  },
  signupButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: PREMIUM_BORDER,
    shadowColor: PREMIUM_NAVY,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 2,
  },
  signupLink: {
    fontSize: 14,
    color: PREMIUM_NAVY,
    fontWeight: '700',
    letterSpacing: 0.1,
  },
});
