import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Home, Package, ShoppingCart, ClipboardList, User } from 'lucide-react';
import { HomeScreen } from '../screens/home/HomeScreen';
import { CatalogNavigator } from './CatalogNavigator';
import { CartNavigator } from './CartNavigator';
import { OrdersNavigator } from './OrdersNavigator';
import { AccountScreen } from '../screens/account/AccountScreen';
import { colors, typography } from '../theme/tbsTheme';
import { Platform } from 'react-native';

const Tab = createBottomTabNavigator();

export const MainTabsNavigator = () => {
  return (
    <Tab.Navigator
      id="main-tabs"
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.rojo,
        tabBarInactiveTintColor: colors.gris,
        tabBarStyle: {
          backgroundColor: colors.fondoBlanco,
          borderTopWidth: 1,
          borderTopColor: colors.bordeHeader,
          height: Platform.OS === 'ios' ? 88 : 70,
          paddingBottom: Platform.OS === 'ios' ? 30 : 12,
          paddingTop: 12,
        },
        tabBarLabelStyle: {
          fontFamily: 'Outfit',
          fontWeight: '700',
          fontSize: 11,
        },
      }}
    >
      <Tab.Screen
        name="Inicio"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ color, size }) => <Home color={color} size={size} />,
        }}
      />
      <Tab.Screen
        name="Catálogo"
        component={CatalogNavigator}
        options={{
          tabBarIcon: ({ color, size }) => <Package color={color} size={size} />,
        }}
      />
      <Tab.Screen
        name="Carrito"
        component={CartNavigator}
        options={{
          tabBarIcon: ({ color, size }) => <ShoppingCart color={color} size={size} />,
        }}
      />
      <Tab.Screen
        name="Pedidos"
        component={OrdersNavigator}
        options={{
          tabBarIcon: ({ color, size }) => <ClipboardList color={color} size={size} />,
        }}
      />
      <Tab.Screen
        name="Cuenta"
        component={AccountScreen}
        options={{
          tabBarIcon: ({ color, size }) => <User color={color} size={size} />,
        }}
      />
    </Tab.Navigator>
  );
};
