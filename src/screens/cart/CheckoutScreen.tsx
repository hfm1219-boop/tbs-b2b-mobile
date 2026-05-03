import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert, TouchableOpacity, SafeAreaView } from 'react-native';
import { ChevronLeft } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { tbsApi } from '../../lib/tbsApi';
import { AppButton } from '../../components/AppButton';
import { AppInput } from '../../components/AppInput';
import { colors, typography, spacing, radius, shadows } from '../../theme/tbsTheme';

export const CheckoutScreen = ({ navigation }: any) => {
  const { items, total, clearCart } = useCart();
  const { user } = useAuth();
  const [address, setAddress] = useState(user?.address || '');
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);

  const handleConfirm = async () => {
    if (!address) {
      Alert.alert('Error', 'Por favor ingresa una dirección de entrega');
      return;
    }

    setLoading(true);
    try {
      const order = await tbsApi.createOrder({
        items,
        total,
        address,
        notes,
        customerId: user?.id
      });
      
      Alert.alert(
        '¡Pedido Exitoso!', 
        `Tu pedido ${order.id} ha sido recibido correctamente.`,
        [{ text: 'Ver mis Pedidos', onPress: () => {
          clearCart();
          navigation.navigate('Pedidos');
        }}]
      );
    } catch (e) {
      Alert.alert('Error', 'No se pudo crear el pedido');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.topAccent} />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <ChevronLeft color={colors.texto} size={24} />
        </TouchableOpacity>
        <View style={styles.headerTitleContainer}>
          <Text style={styles.headerEyebrow}>FINALIZAR COMPRA</Text>
          <Text style={styles.headerTitle}>Checkout B2B</Text>
        </View>
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        <Text style={styles.sectionTitle}>Información de Entrega</Text>
        <View style={styles.card}>
          <AppInput 
            label="DIRECCIÓN DE ENVÍO"
            value={address}
            onChangeText={setAddress}
            placeholder="Calle, ciudad, departamento"
          />
          <AppInput 
            label="OBSERVACIONES (OPCIONAL)"
            value={notes}
            onChangeText={setNotes}
            placeholder="Ej: Entregar por recepción"
          />
        </View>

        <Text style={styles.sectionTitle}>Resumen del Pedido</Text>
        <View style={styles.card}>
          {items.map(item => (
            <View key={item.id} style={styles.row}>
              <Text style={styles.itemName}>{item.name} x {item.quantity}</Text>
              <Text style={styles.itemPrice}>${(item.price * item.quantity).toLocaleString()}</Text>
            </View>
          ))}
          <View style={styles.divider} />
          <View style={styles.row}>
            <Text style={styles.totalLabel}>Total a Pagar</Text>
            <Text style={styles.totalPrice}>${total.toLocaleString()}</Text>
          </View>
        </View>

        <AppButton 
          title="Confirmar Pedido" 
          onPress={handleConfirm} 
          loading={loading}
          style={styles.button}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: colors.fondo 
  },
  topAccent: {
    height: 4,
    backgroundColor: colors.rojo,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.lg,
    backgroundColor: colors.fondoBlanco,
    borderBottomWidth: 1,
    borderBottomColor: colors.bordeHeader,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: radius.md,
    backgroundColor: colors.fondoSuave,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  headerTitleContainer: {
    flex: 1,
  },
  headerEyebrow: {
    ...typography.eyebrow,
    fontSize: 9,
    marginBottom: 2,
  },
  headerTitle: {
    ...typography.h3,
    fontSize: 18,
  },
  scroll: {
    flex: 1,
  },
  content: { 
    padding: spacing.xl 
  },
  sectionTitle: { 
    ...typography.h3,
    fontSize: 14,
    color: colors.gris,
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    marginBottom: spacing.md,
    marginTop: spacing.sm,
  },
  card: { 
    backgroundColor: colors.fondoBlanco, 
    borderRadius: radius.xl, 
    padding: spacing.xl, 
    marginBottom: spacing.xxl,
    ...shadows.panel,
    borderWidth: 1,
    borderColor: colors.bordeSuave,
  },
  row: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    marginBottom: spacing.sm 
  },
  itemName: { 
    flex: 1, 
    ...typography.body,
    fontSize: 14,
  },
  itemPrice: { 
    ...typography.bodyBold,
    fontSize: 14,
  },
  divider: { 
    height: 1, 
    backgroundColor: colors.bordeMuySuave, 
    marginVertical: spacing.lg 
  },
  totalLabel: { 
    ...typography.h3,
    fontSize: 15,
  },
  totalPrice: { 
    ...typography.h2,
    fontSize: 20,
    color: colors.rojo,
  },
  button: { 
    marginTop: spacing.sm, 
    marginBottom: spacing.xxxl 
  },
});
