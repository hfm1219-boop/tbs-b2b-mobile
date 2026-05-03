import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TextInput, 
  TouchableOpacity, 
  SafeAreaView, 
  KeyboardAvoidingView, 
  Platform,
  ScrollView,
  StatusBar
} from 'react-native';
import { useAuth } from '../../context/AuthContext';
import { colors, typography, spacing, radius, shadows } from '../../theme/tbsTheme';
import { TbsLogo } from '../../components/TbsLogo';
import { ShieldCheck, Truck, BarChart3, ChevronRight } from 'lucide-react';
import { AppButton } from '../../components/AppButton';
import { AppInput } from '../../components/AppInput';

const BenefitItem = ({ text }: { text: string }) => (
  <View style={styles.benefitItem}>
    <View style={styles.checkCircle}>
      <ShieldCheck color={colors.blanco} size={14} strokeWidth={3} />
    </View>
    <Text style={styles.benefitText}>{text}</Text>
  </View>
);

export const LoginScreen = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();

  const handleLogin = async () => {
    if (!email.trim() || !password.trim()) {
      setError('Email y contraseña son obligatorios.');
      return;
    }

    setLoading(true);
    setError('');
    try {
      await login({ email, password });
    } catch (e: any) {
      setError(e.message || 'Error al iniciar sesión. Intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.rojo} />
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        bounces={false}
      >
        {/* Top Hero Section */}
        <View style={styles.hero}>
          <SafeAreaView>
            <TbsLogo white withDot size={40} containerStyle={styles.logoContainer} />
            
            <Text style={styles.heroTitle}>
              Tu portal de compras B2B.
            </Text>
            
            <View style={styles.benefitList}>
              <BenefitItem text="Precios mayoristas exclusivos" />
              <BenefitItem text="Crédito a 30, 60 y 90 días" />
              <BenefitItem text="Logística propia y eficiente" />
              <BenefitItem text="Reportes de compra y analítica" />
            </View>
          </SafeAreaView>
        </View>

        {/* Bottom Form Card Section */}
        <View style={styles.formSection}>
          <View style={styles.card}>
            <Text style={styles.formTitle}>Iniciar Sesión en TBS</Text>
            <Text style={styles.formSubtitle}>Ingresa tus credenciales para acceder a tu plataforma.</Text>

            {error ? (
              <View style={styles.errorContainer}>
                <Text style={styles.errorText}>{error}</Text>
              </View>
            ) : null}

            <AppInput
              label="EMAIL CORPORATIVO"
              value={email}
              onChangeText={setEmail}
              placeholder="ejemplo@empresa.com"
              autoCapitalize="none"
            />

            <AppInput
              label="CONTRASEÑA"
              value={password}
              onChangeText={setPassword}
              placeholder="••••••••"
              secureTextEntry
            />

            <TouchableOpacity style={styles.forgotBtn}>
              <Text style={styles.forgotText}>¿Olvidaste tu contraseña?</Text>
            </TouchableOpacity>

            <AppButton
              title="INGRESAR A MI PORTAL"
              onPress={handleLogin}
              loading={loading}
              style={styles.loginBtn}
            />

            <View style={styles.footer}>
              <Text style={styles.footerText}>¿Aún no tienes cuenta B2B?</Text>
              <TouchableOpacity style={styles.registerBtn}>
                <Text style={styles.registerText}>SOLICITAR ACCESO</Text>
                <ChevronRight size={16} color={colors.rojo} strokeWidth={3} />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.rojo,
  },
  scrollContent: {
    flexGrow: 1,
  },
  hero: {
    backgroundColor: colors.rojo,
    paddingHorizontal: 24,
    paddingTop: Platform.OS === 'web' ? 40 : 20,
    paddingBottom: 60,
  },
  logoContainer: {
    marginBottom: 40,
  },
  heroTitle: {
    fontFamily: 'Outfit',
    fontWeight: '900',
    fontSize: 38,
    lineHeight: 42,
    letterSpacing: -1.5,
    color: colors.blanco,
    marginBottom: 32,
  },
  benefitList: {
    gap: 16,
  },
  benefitItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  benefitText: {
    fontFamily: 'Outfit',
    fontWeight: '500',
    fontSize: 16,
    color: colors.blanco,
  },
  formSection: {
    flex: 1,
    backgroundColor: colors.fondo,
    borderTopLeftRadius: 36,
    borderTopRightRadius: 36,
    marginTop: -30,
    paddingHorizontal: 24,
    paddingTop: 40,
    paddingBottom: 60,
  },
  card: {
    backgroundColor: 'transparent',
  },
  formTitle: {
    fontFamily: 'Outfit',
    fontWeight: '900',
    fontSize: 24,
    color: colors.texto,
    marginBottom: 8,
  },
  formSubtitle: {
    fontFamily: 'Outfit',
    fontWeight: '500',
    fontSize: 15,
    color: colors.textoSecundario,
    marginBottom: 32,
  },
  errorContainer: {
    backgroundColor: colors.rojoSuave,
    padding: 12,
    borderRadius: 12,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: colors.rojo + '30',
  },
  errorText: {
    ...typography.bodyBold,
    fontSize: 13,
    color: colors.rojo,
    textAlign: 'center',
  },
  formGroup: {
    marginBottom: 20,
  },
  forgotBtn: {
    alignSelf: 'flex-end',
    marginBottom: 32,
  },
  forgotText: {
    fontFamily: 'Outfit',
    fontWeight: '700',
    fontSize: 14,
    color: colors.rojo,
  },
  loginBtn: {
    height: 56,
    borderRadius: 16,
  },
  footer: {
    marginTop: 40,
    alignItems: 'center',
  },
  footerText: {
    ...typography.body,
    fontSize: 14,
    marginBottom: 12,
  },
  registerBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.rojoSuave,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 999,
  },
  registerText: {
    fontFamily: 'Outfit',
    fontWeight: '900',
    fontSize: 12,
    color: colors.rojo,
    marginRight: 4,
    letterSpacing: 1,
  },
});
