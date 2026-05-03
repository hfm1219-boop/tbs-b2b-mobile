export const colors = {
  rojo: '#A90000',
  rojoOscuro: '#8F0000',
  rojoSuave: '#FFF1F1',
  rojoHover: '#C83A3A',
  rojoIcono: '#C21D1D',
  rojoBadge: '#D90000',

  texto: '#1F2933',
  textoSecundario: '#4B5563',
  gris: '#6B7280',
  grisOscuro: '#303844',
  grisSuave: '#E2E8F0',
  grisGrafico: '#2D333B',
  slate: '#334155',
  dark: '#0F172A',

  borde: '#E4E7EC',
  bordeSuave: '#EEF0F3',
  bordeMuySuave: '#F1F3F5',
  bordeInput: '#DDE1E7',
  bordeCard: '#E8EAEE',
  bordeHeader: '#EFEFEF',
  bordeRojoSuave: '#F0D3D3',

  fondo: '#FCFCFC',
  fondoBlanco: '#FFFFFF',
  fondoHero: '#FFFDFD',
  fondoInput: '#F9FAFB',
  fondoSuave: '#F8FAFC',
  fondoPanel: '#F8F9FA',
  fondoRojoHover: '#FFF7F7',
  fondoCta: '#FFF9F9',

  blanco: '#FFFFFF',
  negro: '#000000',
};

export const radius = {
  sm: 6,
  md: 8,
  lg: 12,
  xl: 16,
  xxl: 24,
  modal: 32,
  full: 999,
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
};

export const shadows = {
  tbs: {
    shadowColor: '#A90000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.18,
    shadowRadius: 8,
    elevation: 3,
  },
  panel: {
    shadowColor: '#1F2933',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 30,
    elevation: 5,
  },
};

export const typography = {
  logo: {
    fontFamily: 'Outfit',
    fontWeight: '900' as const,
    fontSize: 42,
    lineHeight: 42,
    letterSpacing: -3.5,
    color: colors.rojo,
  },
  heroTitle: {
    fontFamily: 'Outfit',
    fontWeight: '900' as const,
    fontSize: 40,
    lineHeight: 42,
    letterSpacing: -1.8,
    color: colors.texto,
  },
  h1: {
    fontFamily: 'Outfit',
    fontWeight: '900' as const,
    fontSize: 34,
    lineHeight: 38,
    letterSpacing: -1.2,
    color: colors.texto,
  },
  h2: {
    fontFamily: 'Outfit',
    fontWeight: '900' as const,
    fontSize: 26,
    lineHeight: 30,
    letterSpacing: -0.8,
    color: colors.texto,
  },
  h3: {
    fontFamily: 'Outfit',
    fontWeight: '900' as const,
    fontSize: 20,
    lineHeight: 24,
    color: colors.texto,
  },
  body: {
    fontFamily: 'Outfit',
    fontWeight: '500' as const,
    fontSize: 15,
    lineHeight: 22,
    color: colors.textoSecundario,
  },
  bodyBold: {
    fontFamily: 'Outfit',
    fontWeight: '700' as const,
    fontSize: 15,
    lineHeight: 22,
    color: colors.texto,
  },
  caption: {
    fontFamily: 'Outfit',
    fontWeight: '700' as const,
    fontSize: 12,
    color: colors.gris,
  },
  eyebrow: {
    fontFamily: 'Outfit',
    fontWeight: '900' as const,
    fontSize: 11,
    letterSpacing: 2,
    textTransform: 'uppercase' as const,
    color: colors.rojo,
  },
  button: {
    fontFamily: 'Outfit',
    fontWeight: '900' as const,
    fontSize: 15,
    color: colors.blanco,
  },
};
