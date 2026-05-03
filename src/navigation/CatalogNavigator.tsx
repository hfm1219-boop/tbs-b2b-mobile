import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { CatalogScreen } from '../screens/catalog/CatalogScreen';
import { ProductDetailScreen } from '../screens/catalog/ProductDetailScreen';
import { colors } from '../theme/tbsTheme';

const Stack = createStackNavigator();

export const CatalogNavigator = () => {
  return (
    <Stack.Navigator
      id="catalog"
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="Catálogo Principal" component={CatalogScreen} />
      <Stack.Screen name="ProductDetail" component={ProductDetailScreen} />
    </Stack.Navigator>
  );
};
