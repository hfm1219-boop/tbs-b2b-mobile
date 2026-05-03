import React from 'react';
import { View, Text, StyleSheet, TextInput, ViewStyle, TextStyle } from 'react-native';
import { colors, typography, spacing, radius } from '../theme/tbsTheme';

interface AppInputProps {
  label?: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  secureTextEntry?: boolean;
  error?: string;
  containerStyle?: ViewStyle;
  inputStyle?: TextStyle;
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
}

export const AppInput = ({
  label,
  value,
  onChangeText,
  placeholder,
  secureTextEntry,
  error,
  containerStyle,
  inputStyle,
  autoCapitalize,
}: AppInputProps) => {
  return (
    <View style={[styles.container, containerStyle]}>
      {label && <Text style={styles.label}>{label}</Text>}
      <View style={[styles.inputContainer, error ? styles.inputError : null]}>
        <TextInput
          style={[styles.input, inputStyle]}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.gris}
          secureTextEntry={secureTextEntry}
          autoCapitalize={autoCapitalize}
        />
      </View>
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginBottom: spacing.lg,
  },
  label: {
    ...typography.eyebrow,
    color: colors.grisOscuro,
    marginBottom: 8,
    letterSpacing: 1.5,
  },
  inputContainer: {
    backgroundColor: colors.fondoInput,
    borderRadius: radius.lg,
    height: 52,
    borderWidth: 1,
    borderColor: colors.bordeInput,
    paddingHorizontal: spacing.lg,
    justifyContent: 'center',
  },
  input: {
    fontFamily: 'Inter',
    fontWeight: '500',
    fontSize: 16,
    color: colors.texto,
    height: '100%',
  },
  inputError: {
    borderColor: colors.rojo,
  },
  errorText: {
    fontFamily: 'Outfit',
    fontWeight: '500',
    fontSize: 12,
    color: colors.rojo,
    marginTop: 4,
  },
});
