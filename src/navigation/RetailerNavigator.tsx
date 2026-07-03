import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import RetailerHomeScreen from '../screens/retailer/RetailerHomeScreen';
import CatalogScreen from '../screens/retailer/CatalogScreen';
import CartScreen from '../screens/retailer/CartScreen';
import OrderHistoryScreen from '../screens/retailer/OrderHistoryScreen';
import ProfileScreen from '../screens/profile/ProfileScreen';
import ProductDetailsScreen from '../screens/retailer/ProductDetailsScreen';
import CheckoutScreen from '../screens/retailer/CheckoutScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function CatalogStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerTintColor: '#0F2167',
        headerTitleStyle: { fontWeight: '700', color: '#1E293B' },
        headerStyle: { backgroundColor: '#F8FAFC', elevation: 0, shadowOpacity: 0 },
      }}
    >
      <Stack.Screen
        name="CatalogList"
        component={CatalogScreen}
        options={{ title: 'Browse & Order', headerShown: false }}
      />
      <Stack.Screen
        name="ProductDetails"
        component={ProductDetailsScreen}
        options={{ title: 'Product Details' }}
      />
      <Stack.Screen
        name="Checkout"
        component={CheckoutScreen}
        options={{ title: 'Checkout' }}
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
        name="OrderHistoryList"
        component={OrderHistoryScreen}
        options={{ title: 'Order History', headerShown: false }}
      />
    </Stack.Navigator>
  );
}

export default function RetailerNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: string = '';

          if (route.name === 'Home') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Catalog') {
            iconName = focused ? 'shopping-outline' : 'shopping';
          } else if (route.name === 'Cart') {
            iconName = focused ? 'cart' : 'cart-outline';
          } else if (route.name === 'Orders') {
            iconName = focused ? 'file-document' : 'file-document-outline';
          } else if (route.name === 'Profile') {
            iconName = focused ? 'account' : 'account-outline';
          }

          return <MaterialCommunityIcons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#0F2167',
        tabBarInactiveTintColor: '#94A3B8',
        tabBarStyle: { backgroundColor: '#FFFFFF', borderTopWidth: 0, elevation: 8, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 12, shadowOffset: { width: 0, height: -4 }, height: 64, paddingBottom: 8 },
        tabBarLabelStyle: { fontSize: 11, fontWeight: '700', marginBottom: 4 },
      })}
    >
      <Tab.Screen
        name="Home"
        component={RetailerHomeScreen}
        options={{
          title: 'Dashboard',
        }}
      />
      <Tab.Screen
        name="Catalog"
        component={CatalogStack}
        options={{
          title: 'Browse',
        }}
      />
      <Tab.Screen
        name="Cart"
        component={CartScreen}
        options={{
          title: 'Cart',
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
        name="Profile"
        component={ProfileScreen}
        options={{
          title: 'Profile',
        }}
      />
    </Tab.Navigator>
  );
}
