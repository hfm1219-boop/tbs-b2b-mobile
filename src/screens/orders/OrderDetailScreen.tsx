import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, ActivityIndicator, TouchableOpacity, SafeAreaView } from 'react-native';
import { ChevronLeft } from 'lucide-react';
import { tbsApi } from '../../lib/tbsApi';
import { colors, typography, spacing, radius, shadows } from '../../theme/tbsTheme';
import { StatusBadge } from '../../components/StatusBadge';

export const OrderDetailScreen = ({ route, navigation }: any) => {
  const { orderId } = route.params;
  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDetail();
  }, [orderId]);

  const loadDetail = async () => {
    try {
      const data = await tbsApi.getOrderDetail(orderId);
      setOrder(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={colors.rojo} />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.topAccent} />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <ChevronLeft color={colors.texto} size={24} />
        </TouchableOpacity>
        <View style={styles.headerTitleContainer}>
          <Text style={styles.headerEyebrow}>DETALLE DEL PEDIDO</Text>
          <Text style={styles.headerTitle}>{order.orderNumber || `Pedido #${order.id}`}</Text>
        </View>
        <StatusBadge status={order.status} />
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Detalles del Abastecimiento</Text>
          <Text style={styles.infoText}>Fecha del Pedido: {order.date}</Text>
          <View style={styles.divider} />
          {order.items.map((item: any, index: number) => (
            <View key={`${item.id}-${index}`} style={styles.row}>
              <Text style={styles.itemName}>{item.name} x {item.quantity}</Text>
              <Text style={styles.itemPrice}>${(item.price * item.quantity).toLocaleString()}</Text>
            </View>
          ))}
          <View style={styles.divider} />
          <View style={styles.row}>
            <Text style={styles.totalLabel}>Total Facturado</Text>
            <Text style={styles.totalPrice}>${order.total.toLocaleString()}</Text>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Rastreo en Tiempo Real</Text>
          {order.history.map((step: any, index: number) => (
            <View key={index} style={styles.historyRow}>
              <View style={[
                styles.dotActive, 
                index !== order.history.length - 1 && { backgroundColor: colors.grisSuave } 
              ]} />
              {index !== order.history.length - 1 && <View style={styles.historyLine} />}
              <View style={styles.historyInfo}>
                <Text style={[
                  styles.historyText,
                  index === order.history.length - 1 && { color: colors.rojo }
                ]}>
                  {step.status.toUpperCase()}
                </Text>
                <Text style={styles.historyDate}>{step.date}</Text>
              </View>
            </View>
          ))}
        </View>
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
  center: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center',
    backgroundColor: colors.fondo,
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
  card: { 
    backgroundColor: colors.fondoBlanco, 
    borderRadius: radius.xl, 
    padding: spacing.xl, 
    marginBottom: spacing.xxl,
    ...shadows.panel,
    borderWidth: 1,
    borderColor: colors.bordeSuave,
  },
  cardTitle: { 
    ...typography.h3,
    fontSize: 15,
    marginBottom: spacing.lg,
    color: colors.texto,
  },
  infoText: { 
    ...typography.body,
    fontSize: 13,
    color: colors.textoSecundario,
    marginBottom: 4,
  },
  divider: { 
    height: 1, 
    backgroundColor: colors.bordeMuySuave, 
    marginVertical: spacing.lg 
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
  totalLabel: { 
    ...typography.h3,
    fontSize: 15,
  },
  totalPrice: { 
    ...typography.h2,
    fontSize: 22,
    color: colors.rojo,
  },
  historyRow: { 
    flexDirection: 'row', 
    minHeight: 60,
  },
  dotActive: { 
    width: 12, 
    height: 12, 
    borderRadius: 6, 
    backgroundColor: colors.rojo, 
    marginRight: 16,
    marginTop: 4,
  },
  historyLine: { 
    position: 'absolute', 
    left: 5, 
    top: 20, 
    width: 2, 
    height: 40, 
    backgroundColor: colors.rojoSuave,
  },
  historyInfo: {
    flex: 1,
  },
  historyText: { 
    ...typography.bodyBold,
    fontSize: 14,
    color: colors.texto,
  },
  historyDate: {
    ...typography.caption,
    fontSize: 11,
    marginTop: 2,
    color: colors.gris,
  },
});
