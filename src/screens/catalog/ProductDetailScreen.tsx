import React, { useState, useEffect } from 'react';
import { View, Text, Image, StyleSheet, ScrollView, ActivityIndicator, TouchableOpacity, SafeAreaView, Platform, Alert } from 'react-native';
import { Minus, Plus, ShoppingCart, ArrowLeft, Share2, Heart } from 'lucide-react';
import { tbsApi } from '../../lib/tbsApi';
import { useCart } from '../../context/CartContext';
import { AppButton } from '../../components/AppButton';
import { colors, typography, spacing, radius, shadows } from '../../theme/tbsTheme';

export const ProductDetailScreen = ({ route, navigation }: any) => {
  const { productId } = route.params;
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCart();

  const handleAddToCart = () => {
    addItem(product, quantity);
    Alert.alert(
      "Producto Agregado",
      `${product.name} x${quantity} se ha añadido a tu pedido.`,
      [
        { text: "Seguir Comprando", style: "cancel" },
        { text: "Ver Carrito", onPress: () => navigation.navigate('Cart') }
      ]
    );
  };

  useEffect(() => {
    loadProduct();
  }, [productId]);

  const loadProduct = async () => {
    try {
      const data = await tbsApi.getProductDetail(productId);
      setProduct(data);
    } catch (error) {
      console.error(error);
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

  if (!product) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>Producto no encontrado</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.topAccent} />
      {/* Custom Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.headerButton}>
          <ArrowLeft color={colors.texto} size={24} />
        </TouchableOpacity>
        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.headerButton}>
            <Share2 color={colors.texto} size={24} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerButton}>
            <Heart color={colors.texto} size={24} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.imageContainer}>
          <Image 
            source={{ uri: product.image }} 
            style={styles.image} 
            resizeMode="contain"
          />
          {product.origin && (
            <View style={styles.originBadge}>
              <Text style={styles.originBadgeText}>{product.origin}</Text>
            </View>
          )}
        </View>

        <View style={styles.content}>
          <View style={styles.categoryRow}>
            <Text style={styles.category}>{product.category}</Text>
          </View>
          
          <Text style={styles.name}>{product.name}</Text>
          <Text style={styles.specs}>{product.specs || 'N/A'}</Text>
          
          <View style={styles.priceSection}>
             <View>
              <Text style={styles.priceLabel}>PRECIO B2B EXCLUSIVO</Text>
              <Text style={styles.price}>${product.price.toLocaleString()}</Text>
             </View>
             <View style={styles.stockBadge}>
               <Text style={styles.stockText}>En Stock</Text>
             </View>
          </View>

          <View style={styles.divider} />

          <Text style={styles.sectionTitle}>Descripción</Text>
          <Text style={styles.description}>
            {product.description || 'Producto de alta calidad para abastecimiento de negocios. TBS garantiza la originalidad y el cumplimiento de entrega en este producto.'}
          </Text>

          <View style={styles.benefitBox}>
             <Text style={styles.benefitTitle}>Compromiso TBS</Text>
             <View style={styles.benefitItem}>
                <Text style={styles.benefitCheck}>✓</Text>
                <Text style={styles.benefitText}>Entrega en 24-48 horas hábiles</Text>
             </View>
             <View style={styles.benefitItem}>
                <Text style={styles.benefitCheck}>✓</Text>
                <Text style={styles.benefitText}>Facturación electrónica automática</Text>
             </View>
          </View>
        </View>
      </ScrollView>

      {/* Footer Actions */}
      <View style={styles.footer}>
        <View style={styles.quantityContainer}>
          <TouchableOpacity 
            style={styles.qtyBtn} 
            onPress={() => setQuantity(Math.max(1, quantity - 1))}
          >
            <Minus color={colors.texto} size={20} />
          </TouchableOpacity>
          <Text style={styles.quantity}>{quantity}</Text>
          <TouchableOpacity 
            style={styles.qtyBtn} 
            onPress={() => setQuantity(quantity + 1)}
          >
            <Plus color={colors.texto} size={20} />
          </TouchableOpacity>
        </View>
        
        <AppButton
          title="AGREGAR AL PEDIDO"
          style={styles.buyButton}
          onPress={handleAddToCart}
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    backgroundColor: colors.fondoBlanco,
    borderBottomWidth: 1,
    borderBottomColor: colors.bordeHeader,
    zIndex: 10,
  },
  headerActions: {
    flexDirection: 'row',
  },
  headerButton: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: spacing.sm,
  },
  imageContainer: {
    width: '100%',
    aspectRatio: 1,
    backgroundColor: colors.fondoInput,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  image: {
    width: '80%',
    height: '80%',
  },
  originBadge: {
    position: 'absolute',
    bottom: spacing.xl,
    left: spacing.xl,
    backgroundColor: colors.rojo,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: radius.sm,
  },
  originBadgeText: {
    ...typography.caption,
    color: colors.blanco,
    textTransform: 'uppercase',
  },
  content: {
    padding: spacing.xl,
    paddingBottom: 100,
  },
  categoryRow: {
    marginBottom: spacing.xs,
  },
  category: {
    fontFamily: 'Outfit',
    fontWeight: '900',
    fontSize: 12,
    color: colors.gris,
    textTransform: 'uppercase',
    letterSpacing: 1.5,
  },
  name: {
    ...typography.h1,
    fontSize: 28,
    lineHeight: 32,
  },
  specs: {
    fontFamily: 'Outfit',
    fontWeight: '500',
    fontSize: 16,
    color: colors.textoSecundario,
    marginTop: 8,
  },
  priceSection: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.xl,
    padding: spacing.xl,
    backgroundColor: colors.fondoSuave,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.bordeSuave,
  },
  priceLabel: {
    ...typography.eyebrow,
    fontSize: 9,
    marginBottom: 4,
    color: colors.rojo,
  },
  price: {
    ...typography.h2,
    fontSize: 32,
    color: colors.rojo,
  },
  stockBadge: {
    backgroundColor: 'rgba(16, 185, 129, 0.1)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: radius.full,
  },
  stockText: {
    fontFamily: 'Outfit',
    fontWeight: '700',
    fontSize: 12,
    color: '#10B981',
  },
  divider: {
    height: 1,
    backgroundColor: colors.bordeMuySuave,
    marginVertical: spacing.xxl,
  },
  sectionTitle: {
    ...typography.h3,
    marginBottom: spacing.md,
  },
  description: {
    ...typography.body,
    lineHeight: 24,
  },
  benefitBox: {
    marginTop: spacing.xxxl,
    backgroundColor: colors.fondoHero,
    padding: spacing.xl,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.bordeRojoSuave,
  },
  benefitTitle: {
    fontFamily: 'Outfit',
    fontWeight: '900',
    fontSize: 14,
    color: colors.rojo,
    marginBottom: spacing.md,
  },
  benefitItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  benefitCheck: {
    color: colors.rojo,
    marginRight: 10,
    fontWeight: 'bold',
  },
  benefitText: {
    fontFamily: 'Outfit',
    fontWeight: '500',
    fontSize: 14,
    color: colors.texto,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    padding: spacing.xl,
    backgroundColor: colors.fondoBlanco,
    borderTopWidth: 1,
    borderTopColor: colors.bordeHeader,
    paddingBottom: Platform.OS === 'ios' ? 34 : spacing.xl,
    alignItems: 'center',
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.fondoInput,
    borderRadius: radius.md,
    padding: 4,
    marginRight: spacing.md,
  },
  qtyBtn: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantity: {
    ...typography.bodyBold,
    marginHorizontal: spacing.md,
    minWidth: 20,
    textAlign: 'center',
  },
  buyButton: {
    flex: 1,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    ...typography.body,
    color: colors.rojo,
  },
});
