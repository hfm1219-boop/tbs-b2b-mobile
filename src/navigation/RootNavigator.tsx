import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { View, ActivityIndicator } from 'react-native';
import { AuthNavigator } from './AuthNavigator';
import { MainTabsNavigator } from './MainTabsNavigator';
import { useAuth } from '../context/AuthContext';
import { colors } from '../theme/tbsTheme';

export const RootNavigator = () => {
  const { token, isLoading } = useAuth();

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.fondo }}>
        <ActivityIndicator size="large" color={colors.rojo} />
      </View>
    );
  }

  return (
    <NavigationContainer>
      {token ? <MainTabsNavigator /> : <AuthNavigator />}
    </NavigationContainer>
  );
};
