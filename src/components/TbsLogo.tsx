import React from 'react';
import { Text, StyleSheet, View, ViewStyle, TextStyle } from 'react-native';
import { colors, typography } from '../theme/tbsTheme';

interface TbsLogoProps {
  withDot?: boolean;
  white?: boolean;
  size?: number;
  containerStyle?: ViewStyle;
}

export const TbsLogo = ({ withDot = false, white = false, size, containerStyle }: TbsLogoProps) => {
  const logoStyle: TextStyle = {
    ...typography.logo,
    color: white ? colors.blanco : colors.rojo,
    ...(size ? { fontSize: size, lineHeight: size + 4 } : {}),
  };

  return (
    <View style={[styles.container, containerStyle]}>
      <Text style={logoStyle}>
        TBS{withDot && <Text style={{ color: white ? colors.blanco : colors.rojo }}>.</Text>}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
