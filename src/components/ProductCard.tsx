import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { Plus, ShoppingCart } from 'lucide-react';
import { colors, typography, radius, shadows, spacing } from '../theme/tbsTheme';

interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  origin?: string;
  specs?: string;
}

interface ProductCardProps {
  product: Product;
  onPress: () => void;
  onAddToCart: () => void;
}

export const ProductCard = ({ product, onPress, onAddToCart }: ProductCardProps) => {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.9}>
      <View style={styles.imageWrap}>
        <Image 
          source={{ uri: product.image }} 
          style={styles.image} 
          resizeMode="contain"
        />
        {product.origin && (
          <View style={styles.originChip}>
            <Text style={styles.originChipText}>{product.origin}</Text>
          </View>
        )}
      </View>

      <View style={styles.content}>
        <Text style={styles.category}>{product.category}</Text>
        <Text style={styles.name} numberOfLines={2}>
          {product.name}
        </Text>
        {product.specs && (
          <Text style={styles.specs} numberOfLines={1}>
            {product.specs}
          </Text>
        )}

        <View style={styles.footer}>
          <View>
            <Text style={styles.priceLabel}>PRECIO B2B</Text>
            <Text style={styles.price}>${product.price.toLocaleString()}</Text>
          </View>
          
          <TouchableOpacity 
            style={styles.addButton} 
            onPress={onAddToCart}
            activeOpacity={0.7}
          >
            <Plus color={colors.blanco} size={20} strokeWidth={2.5} />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.fondoBlanco,
    borderWidth: 1,
    borderColor: colors.borde,
    borderRadius: radius.lg,
    overflow: 'hidden',
    width: '48%',
    marginBottom: spacing.lg,
  },
  imageWrap: {
    width: '100%',
    aspectRatio: 1,
    backgroundColor: colors.fondoInput,
    padding: spacing.md,
    position: 'relative',
  },
  image: {
    flex: 1,
  },
  originChip: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
    backgroundColor: colors.rojo,
    borderRadius: radius.sm,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  originChipText: {
    fontFamily: 'Outfit',
    fontWeight: '900',
    fontSize: 9,
    color: colors.blanco,
    textTransform: 'uppercase',
  },
  content: {
    padding: spacing.md,
  },
  category: {
    fontFamily: 'Outfit',
    fontWeight: '900',
    fontSize: 10,
    color: colors.gris,
    textTransform: 'uppercase',
    letterSpacing: 1.5,
  },
  name: {
    fontFamily: 'Outfit',
    fontWeight: '900',
    fontSize: 16,
    lineHeight: 20,
    color: colors.texto,
    marginTop: 4,
  },
  specs: {
    fontFamily: 'Outfit',
    fontWeight: '500',
    fontSize: 12,
    color: colors.gris,
    marginTop: 4,
  },
  footer: {
    borderTopWidth: 1,
    borderTopColor: colors.bordeMuySuave,
    marginTop: spacing.md,
    paddingTop: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  priceLabel: {
    fontFamily: 'Outfit',
    fontWeight: '700',
    fontSize: 9,
    color: colors.rojo,
    letterSpacing: 0.5,
  },
  price: {
    fontFamily: 'Outfit',
    fontWeight: '900',
    fontSize: 18,
    color: colors.rojo,
  },
  addButton: {
    width: 36,
    height: 36,
    borderRadius: radius.md,
    backgroundColor: colors.rojo,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.tbs,
  },
});
