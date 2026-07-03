import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialCommunityIcons } from '@expo/vector-icons';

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
        headerTintColor: '#0052CC',
        headerTitleStyle: { fontWeight: '600' },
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
        headerTintColor: '#0052CC',
        headerTitleStyle: { fontWeight: '600' },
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
        headerTintColor: '#0052CC',
        headerTitleStyle: { fontWeight: '600' },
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
        headerTintColor: '#0052CC',
        headerTitleStyle: { fontWeight: '600' },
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
        headerTintColor: '#0052CC',
        headerTitleStyle: { fontWeight: '600' },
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

          return <MaterialCommunityIcons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#0052CC',
        tabBarInactiveTintColor: '#666',
        tabBarLabelStyle: { fontSize: 10, marginBottom: 4 },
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
