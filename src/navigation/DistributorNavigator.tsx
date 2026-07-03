import React from 'react';
import { View, Platform } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import DistributorHomeScreen from '../screens/distributor/DistributorHomeScreen';
import OrderManagementScreen from '../screens/distributor/OrderManagementScreen';
import PicklistScreen from '../screens/distributor/PicklistScreen';
import SalesTeamScreen from '../screens/distributor/SalesTeamScreen';
import ReportsScreen from '../screens/distributor/ReportsScreen';
import ProfileScreen from '../screens/profile/ProfileScreen';
import BarcodeScannerScreen from '../screens/warehouse/BarcodeScannerScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function DashboardStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerTintColor: '#0F2167',
        headerTitleStyle: { fontWeight: '700', color: '#1E293B' },
        headerStyle: { backgroundColor: '#F8FAFC', elevation: 0, shadowOpacity: 0 },
      }}
    >
      <Stack.Screen
        name="DashboardHome"
        component={DistributorHomeScreen}
        options={{ title: 'Dashboard', headerShown: false }}
      />
    </Stack.Navigator>
  );
}

function OrderStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerTintColor: '#0F2167',
        headerTitleStyle: { fontWeight: '700', color: '#1E293B' },
        headerStyle: { backgroundColor: '#F8FAFC', elevation: 0, shadowOpacity: 0 },
      }}
    >
      <Stack.Screen
        name="OrdersList"
        component={OrderManagementScreen}
        options={{ title: 'Orders', headerShown: false }}
      />
    </Stack.Navigator>
  );
}

function WarehouseStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerTintColor: '#0F2167',
        headerTitleStyle: { fontWeight: '700', color: '#1E293B' },
        headerStyle: { backgroundColor: '#F8FAFC', elevation: 0, shadowOpacity: 0 },
      }}
    >
      <Stack.Screen
        name="PicklistHome"
        component={PicklistScreen}
        options={{ title: 'Picklist', headerShown: false }}
      />
      <Stack.Screen
        name="Scanner"
        component={BarcodeScannerScreen}
        options={{ title: 'Barcode Scanner' }}
      />
    </Stack.Navigator>
  );
}

function SalesStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerTintColor: '#0F2167',
        headerTitleStyle: { fontWeight: '700', color: '#1E293B' },
        headerStyle: { backgroundColor: '#F8FAFC', elevation: 0, shadowOpacity: 0 },
      }}
    >
      <Stack.Screen
        name="TeamList"
        component={SalesTeamScreen}
        options={{ title: 'Sales Team', headerShown: false }}
      />
    </Stack.Navigator>
  );
}

function ReportsStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerTintColor: '#0F2167',
        headerTitleStyle: { fontWeight: '700', color: '#1E293B' },
        headerStyle: { backgroundColor: '#F8FAFC', elevation: 0, shadowOpacity: 0 },
      }}
    >
      <Stack.Screen
        name="ReportsList"
        component={ReportsScreen}
        options={{ title: 'Reports', headerShown: false }}
      />
    </Stack.Navigator>
  );
}

export default function DistributorNavigator() {
  const insets = useSafeAreaInsets();
  // 6 tabs on a small device — keep icon/label compact, push bottom above the system nav
  const TAB_BAR_BASE = 64;
  const TAB_BAR_HEIGHT = TAB_BAR_BASE + Math.max(insets.bottom, Platform.OS === 'android' ? 8 : 0);
  const TAB_BAR_PADDING_BOTTOM = Math.max(insets.bottom, Platform.OS === 'android' ? 8 : 0);

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: string = '';

          if (route.name === 'Dashboard') {
            iconName = focused ? 'view-dashboard' : 'view-dashboard-outline';
          } else if (route.name === 'Orders') {
            iconName = focused ? 'clipboard-list' : 'clipboard-list-outline';
          } else if (route.name === 'Warehouse') {
            iconName = focused ? 'warehouse' : 'warehouse';
          } else if (route.name === 'Sales') {
            iconName = focused ? 'chart-line' : 'chart-line';
          } else if (route.name === 'Reports') {
            iconName = focused ? 'chart-bar' : 'chart-bar';
          } else if (route.name === 'Profile') {
            iconName = focused ? 'account' : 'account-outline';
          }

          return (
            <View
              style={{
                width: 40,
                height: 30,
                alignItems: 'center',
                justifyContent: 'center',
                marginTop: 4,
              }}
            >
              <MaterialCommunityIcons name={iconName} size={22} color={color} />
            </View>
          );
        },
        tabBarActiveTintColor: '#0F2167',
        tabBarInactiveTintColor: '#94A3B8',
        tabBarItemStyle: { paddingVertical: 2 },
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopWidth: 0,
          elevation: 8,
          shadowColor: '#000',
          shadowOpacity: 0.06,
          shadowRadius: 12,
          shadowOffset: { width: 0, height: -4 },
          height: TAB_BAR_HEIGHT,
          paddingBottom: TAB_BAR_PADDING_BOTTOM,
          paddingTop: 4,
        },
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: '700',
          marginTop: 0,
          marginBottom: 0,
          letterSpacing: 0.1,
        },
      })}
    >
      <Tab.Screen
        name="Dashboard"
        component={DashboardStack}
        options={{
          title: 'Dashboard',
        }}
      />
      <Tab.Screen
        name="Orders"
        component={OrderStack}
        options={{
          title: 'Orders',
        }}
      />
      <Tab.Screen
        name="Warehouse"
        component={WarehouseStack}
        options={{
          title: 'Warehouse',
        }}
      />
      <Tab.Screen
        name="Sales"
        component={SalesStack}
        options={{
          title: 'Sales',
        }}
      />
      <Tab.Screen
        name="Reports"
        component={ReportsStack}
        options={{
          title: 'Reports',
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          title: 'Profile',
        }}
      />
    </Tab.Navigator>
  );
}
