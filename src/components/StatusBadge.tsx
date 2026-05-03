import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { colors, radius } from '../theme/tbsTheme';

interface StatusBadgeProps {
  status: string;
  containerStyle?: ViewStyle;
}

export const StatusBadge = ({ status, containerStyle }: StatusBadgeProps) => {
  const getStatusStyle = () => {
    switch (status.toLowerCase()) {
      case 'entregado':
        return { bg: 'rgba(16, 185, 129, 0.1)', text: '#10B981' };
      case 'en camino':
        return { bg: 'rgba(59, 130, 246, 0.1)', text: '#3B82F6' };
      case 'procesando':
        return { bg: 'rgba(245, 158, 11, 0.1)', text: '#F59E0B' };
      default:
        return { bg: colors.fondoSuave, text: colors.gris };
    }
  };

  const style = getStatusStyle();

  return (
    <View style={[styles.badge, { backgroundColor: style.bg }, containerStyle]}>
      <Text style={[styles.text, { color: style.text }]}>{status.toUpperCase()}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: radius.sm,
    alignSelf: 'flex-start',
  },
  text: {
    fontFamily: 'Outfit',
    fontWeight: '900',
    fontSize: 10,
    letterSpacing: 0.5,
  },
});
