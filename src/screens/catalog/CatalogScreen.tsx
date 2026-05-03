import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator, TextInput, TouchableOpacity, SafeAreaView, ScrollView, Alert } from 'react-native';
import { Search, Filter, SlidersHorizontal } from 'lucide-react';
import { tbsApi } from '../../lib/tbsApi';
import { ProductCard } from '../../components/ProductCard';
import { useCart } from '../../context/CartContext';
import { colors, typography, spacing, radius, shadows } from '../../theme/tbsTheme';

export const CatalogScreen = ({ navigation }: any) => {
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const { addItem } = useCart();

  const categories = ['Todos', 'Whisky', 'Vodka', 'Ron', 'Ginebra', 'Vinos', 'Tequila'];

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const data = await tbsApi.listProducts();
      setProducts(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
      (p.category && p.category.toLowerCase().includes(search.toLowerCase()));
    
    if (selectedCategory === 'Todos') return matchesSearch;
    return matchesSearch && p.category === selectedCategory;
  });

  const handleAddToCart = (product: any) => {
    addItem(product, 1);
    Alert.alert(
      "¡Agregado!",
      `${product.name} se añadió a tu pedido.`,
      [
        { text: "Seguir", style: "cancel" },
        { text: "Ver Carrito", onPress: () => navigation.navigate('Carrito') }
      ],
      { cancelable: true }
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.topAccent} />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Catálogo B2B</Text>
        <TouchableOpacity style={styles.filterButton} onPress={() => Alert.alert("Filtros", "Funcionalidad de filtros avanzados próximamente.")}>
          <SlidersHorizontal color={colors.blanco} size={20} />
        </TouchableOpacity>
      </View>

      <View style={styles.searchContainer}>
        <View style={styles.searchBox}>
          <Search color={colors.gris} size={20} />
          <TextInput
            style={styles.searchInput}
            placeholder="Buscar licores, marcas..."
            placeholderTextColor={colors.gris}
            value={search}
            onChangeText={setSearch}
          />
        </View>
      </View>

      <View style={styles.categoriesRoot}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoriesScroll}>
          {categories.map((cat) => (
            <TouchableOpacity 
              key={cat} 
              style={[
                styles.categoryChip, 
                selectedCategory === cat && styles.categoryChipActive
              ]}
              onPress={() => setSelectedCategory(cat)}
            >
              <Text style={[
                styles.categoryText,
                selectedCategory === cat && styles.categoryTextActive
              ]}>
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={colors.rojo} />
        </View>
      ) : (
        <FlatList
          data={filteredProducts}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <ProductCard
              product={item}
              onPress={() => navigation.navigate('ProductDetail', { productId: item.id })}
              onAddToCart={() => handleAddToCart(item)}
            />
          )}
          numColumns={2}
          contentContainerStyle={styles.list}
          columnWrapperStyle={styles.columnWrapper}
          ListEmptyComponent={
            <View style={styles.empty}>
              <Text style={styles.emptyText}>No se encontraron productos.</Text>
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.lg,
    backgroundColor: colors.fondoBlanco,
    borderBottomWidth: 1,
    borderBottomColor: colors.bordeHeader,
  },
  headerTitle: {
    ...typography.h2,
  },
  filterButton: {
    width: 40,
    height: 40,
    borderRadius: radius.md,
    backgroundColor: colors.rojo,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.tbs,
  },
  searchContainer: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.lg,
    paddingBottom: spacing.md,
    backgroundColor: colors.fondoBlanco,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.fondoInput,
    borderWidth: 1,
    borderColor: colors.bordeInput,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.md,
    height: 48,
  },
  searchInput: {
    flex: 1,
    marginLeft: spacing.sm,
    fontFamily: 'Inter',
    fontWeight: '500',
    fontSize: 15,
    color: colors.texto,
  },
  categoriesRoot: {
    backgroundColor: colors.fondoBlanco,
    paddingBottom: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.bordeHeader,
  },
  categoriesScroll: {
    paddingHorizontal: spacing.xl,
  },
  categoryChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: radius.full,
    backgroundColor: colors.fondoSuave,
    marginRight: 8,
    borderWidth: 1,
    borderColor: colors.bordeMuySuave,
  },
  categoryChipActive: {
    backgroundColor: colors.rojoSuave,
    borderColor: colors.bordeRojoSuave,
  },
  categoryText: {
    fontFamily: 'Outfit',
    fontWeight: '700',
    fontSize: 13,
    color: colors.textoSecundario,
  },
  categoryTextActive: {
    color: colors.rojo,
  },
  list: {
    padding: spacing.xl,
  },
  columnWrapper: {
    justifyContent: 'space-between',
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
