import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { OrdersScreen } from '../screens/orders/OrdersScreen';
import { OrderDetailScreen } from '../screens/orders/OrderDetailScreen';
import { colors } from '../theme/tbsTheme';

const Stack = createStackNavigator();

export const OrdersNavigator = () => {
  return (
    <Stack.Navigator
      id="orders"
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="ListaPedidos" component={OrdersScreen} />
      <Stack.Screen name="OrderDetail" component={OrderDetailScreen} />
    </Stack.Navigator>
  );
};
