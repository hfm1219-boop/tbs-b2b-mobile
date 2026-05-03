import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { CartScreen } from '../screens/cart/CartScreen';
import { CheckoutScreen } from '../screens/cart/CheckoutScreen';
import { colors } from '../theme/tbsTheme';

const Stack = createStackNavigator();

export const CartNavigator = () => {
  return (
    <Stack.Navigator
      id="cart"
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="CarritoLista" component={CartScreen} />
      <Stack.Screen name="Checkout" component={CheckoutScreen} />
    </Stack.Navigator>
  );
};
