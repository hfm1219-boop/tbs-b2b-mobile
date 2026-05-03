import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, Image } from 'react-native';
import { useAuth } from '../../context/AuthContext';
import { colors, typography, spacing, radius, shadows } from '../../theme/tbsTheme';
import { LogOut, User, Phone, Mail, MapPin, Briefcase, ChevronRight, ShieldCheck, Wallet, Headset, FileText } from 'lucide-react';
import { AppButton } from '../../components/AppButton';

const MenuOption = ({ icon: Icon, title, subtitle, onPress, color = colors.texto }: any) => (
  <TouchableOpacity style={styles.menuOption} onPress={onPress}>
    <View style={styles.optionLeft}>
      <View style={[styles.iconCircle, { backgroundColor: colors.fondoSuave }]}>
        <Icon color={color} size={22} />
      </View>
      <View style={styles.optionTexts}>
        <Text style={styles.optionTitle}>{title}</Text>
        {subtitle && <Text style={styles.optionSubtitle}>{subtitle}</Text>}
      </View>
    </View>
    <ChevronRight color={colors.borde} size={20} />
  </TouchableOpacity>
);

export const AccountScreen = () => {
  const { user, logout } = useAuth();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.topAccent} />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Profile Header */}
        <View style={styles.header}>
          <View style={styles.profileInfo}>
            <View style={styles.avatarCircle}>
              <Text style={styles.avatarText}>{user?.name?.charAt(0) || 'U'}</Text>
              <View style={styles.verifiedBadge}>
                <ShieldCheck color={colors.blanco} size={12} strokeWidth={3} />
              </View>
            </View>
            <View style={styles.nameGroup}>
              <Text style={styles.userName}>{user?.name}</Text>
              <View style={styles.nitBadge}>
                <Text style={styles.nitText}>NIT: {user?.nit || '800.123.456-1'}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* B2B Metrics */}
        <View style={styles.metricsRow}>
           <View style={styles.metricCard}>
             <Text style={styles.metricLabel}>Cupo Disponible</Text>
             <Text style={[styles.metricValue, { color: colors.rojo }]}>$15,000,000</Text>
           </View>
           <View style={styles.metricCard}>
             <Text style={styles.metricLabel}>Condición Pago</Text>
             <Text style={[styles.metricValue, { color: colors.texto }]}>30 DÍAS</Text>
           </View>
        </View>

        {/* Account Sections */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>MI NEGOCIO</Text>
          <View style={styles.card}>
            <View style={styles.infoBox}>
              <Text style={styles.infoLabel}>EMAIL REGISTRADO</Text>
              <Text style={styles.infoValue}>{user?.email}</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.infoBox}>
              <Text style={styles.infoLabel}>TELÉFONO CONTACTO</Text>
              <Text style={styles.infoValue}>{user?.phone}</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.infoBox}>
              <Text style={styles.infoLabel}>DIRECCIÓN PRINCIPAL</Text>
              <Text style={styles.infoValue}>{user?.address}</Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>CONFIGURACIÓN B2B</Text>
          <View style={styles.card}>
            <MenuOption 
              icon={Briefcase} 
              title="Información Tributaria" 
              subtitle="RUT, Cámara de comercio"
              onPress={() => {}}
            />
            <View style={styles.divider} />
            <MenuOption 
              icon={Wallet} 
              title="Cartera y Facturación" 
              subtitle="Historial de pagos y saldos"
              onPress={() => {}}
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>SOPORTE Y AYUDA</Text>
          <View style={styles.card}>
            <MenuOption 
              icon={Headset} 
              title="Asesor TBS Asignado" 
              subtitle="Habla con Juan Pérez"
              onPress={() => {}}
              color={colors.rojo}
            />
            <View style={styles.divider} />
            <MenuOption 
              icon={FileText} 
              title="Términos y Condiciones" 
              onPress={() => {}}
            />
          </View>
        </View>

        <View style={styles.logoutSection}>
          <AppButton 
            title="CERRAR SESIÓN CORPORATIVA" 
            variant="ghost"
            onPress={logout}
            style={styles.logoutBtn}
            textStyle={styles.logoutBtnText}
          />
          <Text style={styles.versionText}>TBS B2B v1.0.0 (Expo Web)</Text>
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
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.xxxl,
    borderBottomWidth: 1,
    borderBottomColor: colors.bordeHeader,
  },
  profileInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: colors.rojo,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  avatarText: {
    fontFamily: 'Outfit',
    fontWeight: '900',
    fontSize: 32,
    color: colors.blanco,
  },
  verifiedBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#10B981',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.blanco,
  },
  nameGroup: {
    marginLeft: spacing.xl,
  },
  userName: {
    ...typography.h2,
    lineHeight: 28,
  },
  nitBadge: {
    marginTop: 4,
    backgroundColor: colors.fondoSuave,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: radius.sm,
    alignSelf: 'flex-start',
  },
  nitText: {
    fontFamily: 'Outfit',
    fontWeight: '700',
    fontSize: 12,
    color: colors.textoSecundario,
  },
  metricsRow: {
    flexDirection: 'row',
    paddingHorizontal: spacing.xl,
    marginTop: -20,
    gap: spacing.lg,
  },
  metricCard: {
    flex: 1,
    backgroundColor: colors.fondoBlanco,
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.borde,
    alignItems: 'center',
    ...shadows.panel,
  },
  metricLabel: {
    fontFamily: 'Outfit',
    fontWeight: '700',
    fontSize: 11,
    color: colors.gris,
    textTransform: 'uppercase',
  },
  metricValue: {
    fontFamily: 'Outfit',
    fontWeight: '900',
    fontSize: 20,
    marginTop: 4,
  },
  section: {
    paddingHorizontal: spacing.xl,
    marginTop: spacing.xxxl,
  },
  sectionTitle: {
    fontFamily: 'Outfit',
    fontWeight: '900',
    fontSize: 11,
    color: colors.gris,
    letterSpacing: 2,
    marginBottom: spacing.md,
  },
  card: {
    backgroundColor: colors.fondoBlanco,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.borde,
    overflow: 'hidden',
  },
  infoBox: {
    padding: spacing.xl,
  },
  infoLabel: {
    fontFamily: 'Outfit',
    fontWeight: '700',
    fontSize: 10,
    color: colors.gris,
    letterSpacing: 1.5,
    marginBottom: 4,
  },
  infoValue: {
    fontFamily: 'Outfit',
    fontWeight: '700',
    fontSize: 14,
    color: colors.texto,
  },
  menuOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.xl,
  },
  optionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionTexts: {
    marginLeft: spacing.lg,
  },
  optionTitle: {
    fontFamily: 'Outfit',
    fontWeight: '900',
    fontSize: 16,
    color: colors.texto,
  },
  optionSubtitle: {
    fontFamily: 'Outfit',
    fontWeight: '500',
    fontSize: 13,
    color: colors.textoSecundario,
    marginTop: 2,
  },
  divider: {
    height: 1,
    backgroundColor: colors.bordeMuySuave,
    marginHorizontal: spacing.xl,
  },
  logoutSection: {
    marginTop: spacing.xxxl,
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.xxxl,
    alignItems: 'center',
  },
  logoutBtn: {
    width: '100%',
  },
  logoutBtnText: {
    color: colors.rojo,
    letterSpacing: 1,
  },
  versionText: {
    ...typography.caption,
    marginTop: spacing.lg,
    color: colors.gris,
  },
});
