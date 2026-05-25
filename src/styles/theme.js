// Design tokens Helix — alinhados com o protótipo visual (PDF de Protótipos)
const theme = {
  colors: {
    primary: '#1B5E4B',       // Verde escuro Helix (fundo de cards e botões principais)
    primaryLight: '#2D7A63',  // Verde médio (hover e elementos secundários)
    accent: '#4CAF87',        // Verde claro (badges OK e elementos de sucesso)
    warning: '#B45309',       // Laranja (badges Alerta — corrigido para contraste WCAG 4.5:1)
    danger: '#DC2626',        // Vermelho (status Evitar em medicamentos)
    background: '#F8FAFC',    // Fundo geral das telas
    surface: '#FFFFFF',       // Fundo de cards
    textPrimary: '#0F172A',   // Texto principal
    textSecondary: '#475569', // Texto secundário e labels
    textDisabled: '#94A3B8',  // Texto desabilitado
    border: '#E2E8F0',        // Bordas de inputs e cards
  },
  typography: {
    fontFamily: 'Inter, system-ui, sans-serif',
    sizes: {
      xs: 11,
      sm: 13,
      md: 15,
      lg: 17,
      xl: 20,
      '2xl': 24,
      '3xl': 30,
    },
    weights: {
      regular: '400',
      medium: '500',
      semibold: '600',
      bold: '700',
    },
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    '2xl': 48,
  },
  borderRadius: {
    sm: 6,
    md: 10,
    lg: 16,
    full: 9999,
  },
  // Área clicável mínima conforme WCAG 2.1 — 44x44px
  minTouchTarget: 44,
};

module.exports = theme;
