import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator, TouchableOpacity, SafeAreaView } from 'react-native';
import { ChevronRight, Clock, Package, Search, Filter } from 'lucide-react';
import { tbsApi } from '../../lib/tbsApi';
import { colors, typography, spacing, radius, shadows } from '../../theme/tbsTheme';
import { StatusBadge } from '../../components/StatusBadge';

export const OrdersScreen = ({ navigation }: any) => {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      const data = await tbsApi.listOrders();
      setOrders(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const renderItem = ({ item }: any) => (
    <TouchableOpacity 
      style={styles.orderCard} 
      activeOpacity={0.7}
      onPress={() => navigation.navigate('OrderDetail', { orderId: item.id })}
    >
      <View style={styles.orderHeader}>
        <View style={styles.orderIdGroup}>
          <Text style={styles.orderEyebrow}>ORDEN B2B</Text>
          <Text style={styles.orderId}>#{item.id}</Text>
        </View>
        <StatusBadge status={item.status} />
      </View>

      <View style={styles.divider} />

      <View style={styles.orderBody}>
        <View style={styles.infoRow}>
          <Clock size={16} color={colors.gris} />
          <Text style={styles.infoText}>{item.date}</Text>
        </View>
        <View style={styles.infoRow}>
          <Package size={16} color={colors.gris} />
          <Text style={styles.infoText}>{item.itemsCount} productos en este pedido</Text>
        </View>
      </View>

      <View style={styles.orderFooter}>
        <View>
          <Text style={styles.totalLabel}>TOTAL FACTURADO</Text>
          <Text style={styles.totalValue}>${item.total.toLocaleString()}</Text>
        </View>
        <View style={styles.detailsBtn}>
          <Text style={styles.detailsBtnText}>DETALLES</Text>
          <ChevronRight size={18} color={colors.rojo} strokeWidth={3} />
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.topAccent} />
      <View style={styles.header}>
        <Text style={styles.headerEyebrow}>HISTORIAL</Text>
        <Text style={styles.headerTitle}>Mis Pedidos</Text>
      </View>

      <View style={styles.filterSection}>
        <View style={styles.searchBox}>
          <Search color={colors.gris} size={18} />
          <Text style={styles.searchPlaceholder}>Buscar por ID o fecha...</Text>
        </View>
        <TouchableOpacity style={styles.filterBtn}>
          <Filter color={colors.texto} size={20} />
        </TouchableOpacity>
      </View>

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={colors.rojo} />
        </View>
      ) : (
        <FlatList
          data={orders}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.list}
          ListEmptyComponent={
            <View style={styles.empty}>
              <Text style={styles.emptyText}>No tienes pedidos registrados todavía.</Text>
            </View>
          }
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.fondo,
  },
  topAccent: {
    height: 4,
    backgroundColor: colors.rojo,
  },
  header: {
    backgroundColor: colors.fondoBlanco,
    padding: spacing.xl,
    borderBottomWidth: 1,
    borderBottomColor: colors.bordeHeader,
  },
  headerEyebrow: {
    ...typography.eyebrow,
    marginBottom: 4,
  },
  headerTitle: {
    ...typography.h2,
  },
  filterSection: {
    flexDirection: 'row',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    alignItems: 'center',
    gap: 12,
  },
  searchBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.fondoInput,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    height: 44,
    borderWidth: 1,
    borderColor: colors.bordeInput,
  },
  searchPlaceholder: {
    fontFamily: 'Inter',
    fontWeight: '500',
    fontSize: 14,
    color: colors.gris,
    marginLeft: 8,
  },
  filterBtn: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    backgroundColor: colors.fondoBlanco,
    borderWidth: 1,
    borderColor: colors.borde,
    alignItems: 'center',
    justifyContent: 'center',
  },
  list: {
    padding: spacing.xl,
  },
  orderCard: {
    backgroundColor: colors.fondoBlanco,
    borderRadius: radius.lg,
    padding: spacing.xl,
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: colors.borde,
    ...shadows.panel,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  orderIdGroup: {
    flex: 1,
  },
  orderEyebrow: {
    fontFamily: 'Outfit',
    fontWeight: '900',
    fontSize: 9,
    color: colors.gris,
    letterSpacing: 1.2,
  },
  orderId: {
    fontFamily: 'Outfit',
    fontWeight: '900',
    fontSize: 18,
    color: colors.texto,
    marginTop: 2,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: radius.sm,
  },
  statusText: {
    fontFamily: 'Outfit',
    fontWeight: '900',
    fontSize: 10,
  },
  divider: {
    height: 1,
    backgroundColor: colors.bordeMuySuave,
    marginVertical: spacing.lg,
  },
  orderBody: {
    gap: 10,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  infoText: {
    fontFamily: 'Outfit',
    fontWeight: '500',
    fontSize: 14,
    color: colors.textoSecundario,
  },
  orderFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.xl,
    paddingTop: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.bordeMuySuave,
  },
  totalLabel: {
    fontFamily: 'Outfit',
    fontWeight: '900',
    fontSize: 9,
    color: colors.gris,
    letterSpacing: 0.5,
  },
  totalValue: {
    fontFamily: 'Outfit',
    fontWeight: '900',
    fontSize: 20,
    color: colors.texto,
  },
  detailsBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  detailsBtnText: {
    fontFamily: 'Outfit',
    fontWeight: '900',
    fontSize: 12,
    color: colors.rojo,
    letterSpacing: 1,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  empty: {
    padding: spacing.xxxl,
    alignItems: 'center',
  },
  emptyText: {
    ...typography.body,
    textAlign: 'center',
  },
});
