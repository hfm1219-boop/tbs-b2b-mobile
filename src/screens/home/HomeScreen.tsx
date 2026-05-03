import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, Platform } from 'react-native';
import { ShoppingBag, Package, TrendingUp, CreditCard, ChevronRight, MapPin, Search, Bell } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { colors, typography, spacing, radius, shadows } from '../../theme/tbsTheme';
import { TbsLogo } from '../../components/TbsLogo';

const QuickAccessCard = ({ icon: Icon, title, description, onPress }: any) => (
  <TouchableOpacity style={styles.quickAccessCard} onPress={onPress}>
    <Icon color={colors.rojoIcono} size={32} strokeWidth={2} />
    <Text style={styles.quickAccessTitle}>{title}</Text>
    <Text style={styles.quickAccessDescription}>{description}</Text>
    <View style={styles.quickAccessFooter}>
      <ChevronRight color={colors.rojo} size={24} />
    </View>
  </TouchableOpacity>
);

export const HomeScreen = ({ navigation }: any) => {
  const { user } = useAuth();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.topAccent} />
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <TbsLogo size={32} />
          <View style={styles.headerActions}>
            <TouchableOpacity style={styles.iconButton}>
              <Search color={colors.texto} size={24} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconButton} onPress={() => navigation.navigate('Orders')}>
              <Bell color={colors.texto} size={24} />
            </TouchableOpacity>
          </View>
        </View>
        
        <TouchableOpacity style={styles.locationBar} onPress={() => navigation.navigate('Account')}>
          <MapPin color={colors.rojo} size={16} />
          <Text style={styles.locationText}>Entregar en: <Text style={styles.locationCity}>Cartagena, Bolívar</Text></Text>
        </TouchableOpacity>
      </View>

      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Hero Section */}
        <View style={styles.hero}>
          <Text style={styles.heroEyebrow}>PLATAFORMA B2B</Text>
          <Text style={styles.heroTitle}>
            Abastece tu negocio.{"\n"}
            Crece con <Text style={styles.heroHighlight}>TBS</Text>.
          </Text>
          <Text style={styles.heroDescription}>
            Gestiona tus pedidos de licores con precios exclusivos para negocios y entrega garantizada.
          </Text>
        </View>

        {/* Quick Access Grid */}
        <View style={styles.section}>
          <View style={styles.grid}>
            <QuickAccessCard 
              icon={Package}
              title="Catálogo"
              description="Explora nuestro inventario premium."
              onPress={() => navigation.navigate('Catálogo')}
            />
            <QuickAccessCard 
              icon={TrendingUp}
              title="Promociones"
              description="Aprovecha ofertas exclusivas."
              onPress={() => navigation.navigate('Catálogo')}
            />
            <QuickAccessCard 
              icon={CreditCard}
              title="Crédito B2B"
              description="Consulta tu saldo y plazos."
              onPress={() => navigation.navigate('Cuenta')}
            />
            <QuickAccessCard 
              icon={ShoppingBag}
              title="Mis Pedidos"
              description="Rastrea tus envíos en tiempo real."
              onPress={() => navigation.navigate('Pedidos')}
            />
          </View>
        </View>

        {/* Benefits Section */}
        <View style={styles.benefitsCard}>
          <Text style={styles.sectionTitle}>Beneficios TBS</Text>
          <View style={styles.benefitItem}>
             <View style={styles.benefitDot} />
             <Text style={styles.benefitText}>Precios preferenciales por volumen</Text>
          </View>
          <View style={styles.benefitItem}>
             <View style={styles.benefitDot} />
             <Text style={styles.benefitText}>Crédito corporativo inmediato</Text>
          </View>
          <View style={styles.benefitItem}>
             <View style={styles.benefitDot} />
             <Text style={styles.benefitText}>Soporte experto 24/7</Text>
          </View>
        </View>
      </ScrollView>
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
    borderBottomWidth: 1,
    borderBottomColor: colors.bordeHeader,
    paddingHorizontal: spacing.xl,
    paddingTop: Platform.OS === 'web' ? spacing.md : 0,
    paddingBottom: spacing.md,
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  headerActions: {
    flexDirection: 'row',
  },
  iconButton: {
    marginLeft: spacing.lg,
  },
  locationBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.fondoInput,
    borderRadius: radius.md,
    padding: spacing.sm,
  },
  locationText: {
    ...typography.caption,
    marginLeft: 6,
    color: colors.textoSecundario,
  },
  locationCity: {
    color: colors.texto,
    fontFamily: 'Outfit',
    fontWeight: '700',
  },
  scrollContent: {
    paddingBottom: spacing.xxxl,
  },
  hero: {
    backgroundColor: colors.fondoHero,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.xxxl,
  },
  heroEyebrow: {
    ...typography.eyebrow,
  },
  heroTitle: {
    ...typography.heroTitle,
    marginTop: spacing.md,
  },
  heroHighlight: {
    color: colors.rojo,
  },
  heroDescription: {
    ...typography.body,
    marginTop: spacing.lg,
    color: colors.textoSecundario,
  },
  section: {
    paddingHorizontal: spacing.xl,
    marginTop: spacing.xl,
  },
  sectionTitle: {
    ...typography.h2,
    marginBottom: spacing.lg,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  quickAccessCard: {
    backgroundColor: colors.fondoBlanco,
    borderWidth: 1,
    borderColor: colors.borde,
    borderRadius: radius.lg,
    padding: spacing.xl,
    width: '48%',
    minHeight: 180,
    marginBottom: spacing.lg,
    ...shadows.panel,
  },
  quickAccessTitle: {
    fontFamily: 'Outfit',
    fontWeight: '900',
    fontSize: 16,
    color: colors.texto,
    marginTop: spacing.lg,
  },
  quickAccessDescription: {
    fontFamily: 'Outfit',
    fontWeight: '500',
    fontSize: 13,
    lineHeight: 18,
    color: colors.textoSecundario,
    marginTop: spacing.sm,
  },
  quickAccessFooter: {
    marginTop: 'auto',
    alignItems: 'flex-end',
  },
  benefitsCard: {
    marginHorizontal: spacing.xl,
    marginTop: spacing.lg,
    backgroundColor: colors.fondoPanel,
    borderRadius: radius.xl,
    padding: spacing.xxl,
    borderWidth: 1,
    borderColor: colors.bordeSuave,
  },
  benefitItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  benefitDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.rojo,
    marginRight: 12,
  },
  benefitText: {
    ...typography.bodyBold,
    fontSize: 14,
  },
});
