import React from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity, SafeAreaView, Platform } from 'react-native';
import { Trash2, Minus, Plus, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { AppButton } from '../../components/AppButton';
import { colors, typography, spacing, radius, shadows } from '../../theme/tbsTheme';

export const CartScreen = ({ navigation }: any) => {
  const { items, removeItem, updateQuantity, total } = useCart();

  const renderItem = ({ item }: any) => (
    <View style={styles.cartItem}>
      <Image 
        source={{ uri: item.image }} 
        style={styles.itemImage} 
        resizeMode="contain" 
      />
      <View style={styles.itemInfo}>
        <Text style={styles.itemCategory}>{item.category}</Text>
        <Text style={styles.itemName} numberOfLines={1}>{item.name}</Text>
        <Text style={styles.itemPrice}>${item.price.toLocaleString()} / un</Text>
        
        <View style={styles.itemActions}>
          <View style={styles.quantityContainer}>
            <TouchableOpacity 
              style={styles.qtyBtn}
              onPress={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
            >
              <Minus color={colors.texto} size={16} />
            </TouchableOpacity>
            <Text style={styles.quantity}>{item.quantity}</Text>
            <TouchableOpacity 
              style={styles.qtyBtn}
              onPress={() => updateQuantity(item.id, item.quantity + 1)}
            >
              <Plus color={colors.texto} size={16} />
            </TouchableOpacity>
          </View>
          
          <TouchableOpacity 
            style={styles.removeBtn}
            onPress={() => removeItem(item.id)}
          >
            <Trash2 color={colors.gris} size={18} />
          </TouchableOpacity>
        </View>
      </View>
      <View style={styles.itemTotal}>
        <Text style={styles.totalLabel}>TOTAL</Text>
        <Text style={styles.lineTotal}>${(item.price * item.quantity).toLocaleString()}</Text>
      </View>
    </View>
  );

  if (items.length === 0) {
    return (
      <SafeAreaView style={styles.emptyContainer}>
        <View style={styles.topAccent} />
        <View style={styles.emptyIconCircle}>
          <ShoppingBag color={colors.rojo} size={48} />
        </View>
        <Text style={styles.emptyTitle}>Tu carrito B2B está vacío</Text>
        <Text style={styles.emptySub}>Añade productos de nuestro catálogo para comenzar tu abastecimiento.</Text>
        <AppButton 
          title="EXPLORAR CATÁLOGO" 
          onPress={() => navigation.navigate('Catálogo')}
          style={styles.emptyBtn}
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.topAccent} />
      <View style={styles.header}>
        <Text style={styles.headerEyebrow}>CARRITO B2B</Text>
        <Text style={styles.headerTitle}>Tu Pedido</Text>
      </View>

      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />

      <View style={styles.footer}>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Subtotal</Text>
          <Text style={styles.summaryValue}>${total.toLocaleString()}</Text>
        </View>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Envío</Text>
          <Text style={[styles.summaryValue, { color: '#10B981' }]}>GRATIS</Text>
        </View>
        
        <View style={styles.totalDivider} />
        
        <View style={styles.totalRow}>
          <View>
            <Text style={styles.totalTitle}>Total Estimado</Text>
            <Text style={styles.totalCaption}>IVA incluido</Text>
          </View>
          <Text style={styles.totalValue}>${total.toLocaleString()}</Text>
        </View>

        <AppButton 
          title="CONFIRMAR PEDIDO" 
          onPress={() => navigation.navigate('Checkout')}
          style={styles.checkoutBtn}
        />
      </View>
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
  list: {
    padding: spacing.xl,
  },
  cartItem: {
    flexDirection: 'row',
    backgroundColor: colors.fondoBlanco,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.borde,
    alignItems: 'center',
  },
  itemImage: {
    width: 70,
    height: 70,
    backgroundColor: colors.fondoInput,
    borderRadius: radius.md,
  },
  itemInfo: {
    flex: 1,
    marginLeft: spacing.md,
  },
  itemCategory: {
    fontFamily: 'Outfit',
    fontWeight: '900',
    fontSize: 9,
    color: colors.gris,
    textTransform: 'uppercase',
  },
  itemName: {
    fontFamily: 'Outfit',
    fontWeight: '900',
    fontSize: 15,
    color: colors.texto,
    marginTop: 2,
  },
  itemPrice: {
    ...typography.caption,
    marginTop: 2,
  },
  itemActions: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.sm,
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.fondoSuave,
    borderRadius: radius.sm,
    padding: 2,
    marginRight: spacing.md,
  },
  qtyBtn: {
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantity: {
    fontFamily: 'Outfit',
    fontWeight: '700',
    fontSize: 13,
    marginHorizontal: spacing.sm,
    minWidth: 15,
    textAlign: 'center',
  },
  removeBtn: {
    padding: 5,
  },
  itemTotal: {
    alignItems: 'flex-end',
    marginLeft: spacing.sm,
  },
  totalLabel: {
    fontFamily: 'Outfit',
    fontWeight: '900',
    fontSize: 9,
    color: colors.gris,
  },
  lineTotal: {
    fontFamily: 'Outfit',
    fontWeight: '900',
    fontSize: 14,
    color: colors.rojo,
  },
  footer: {
    backgroundColor: colors.fondoBlanco,
    padding: spacing.xl,
    borderTopWidth: 1,
    borderTopColor: colors.bordeHeader,
    paddingBottom: Platform.OS === 'ios' ? 34 : spacing.xl,
    ...shadows.panel,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  summaryLabel: {
    fontFamily: 'Outfit',
    fontWeight: '500',
    fontSize: 14,
    color: colors.textoSecundario,
  },
  summaryValue: {
    fontFamily: 'Outfit',
    fontWeight: '700',
    fontSize: 14,
    color: colors.texto,
  },
  totalDivider: {
    height: 1,
    backgroundColor: colors.bordeMuySuave,
    marginVertical: spacing.md,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  totalTitle: {
    fontFamily: 'Outfit',
    fontWeight: '900',
    fontSize: 18,
    color: colors.texto,
  },
  totalCaption: {
    ...typography.caption,
    fontSize: 10,
  },
  totalValue: {
    fontFamily: 'Outfit',
    fontWeight: '900',
    fontSize: 24,
    color: colors.texto,
  },
  checkoutBtn: {
    width: '100%',
  },
  emptyContainer: {
    flex: 1,
    backgroundColor: colors.fondo,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xxxl,
  },
  emptyIconCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.rojoSuave,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  emptyTitle: {
    ...typography.h3,
    marginBottom: spacing.sm,
  },
  emptySub: {
    ...typography.body,
    textAlign: 'center',
    marginBottom: spacing.xl,
  },
  emptyBtn: {
    paddingHorizontal: spacing.xxl,
  },
});
