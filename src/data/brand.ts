export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  accentGold: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  domainTitle: string;
  slogan: string;
  description: string;
  shippingSummary: string;
  paymentSummary: string;
  previewNotice: string;
  logoUrl?: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'nazmkadeh',
  persianName: 'نظم‌کده',
  latinName: 'NAZMKADEH',
  domainTitle: 'نظم‌دهنده‌های خاص خانه و آشپزخانه',
  slogan: 'خانه‌ای مرتب، زندگی زیباتر',
  description:
    'فروشگاه اینترنتی نظم‌کده، واردکننده مستقیم محصولات خاص و کاربردی خانه و آشپزخانه از چین. تمرکز ما عرضه نظم‌دهنده‌های باکیفیت، ملزومات چیدمان، تجهیزات خلاقانه و ارسال به سراسر ایران با امکان پرداخت درب منزل است.',
  shippingSummary: 'ارسال به سراسر ایران',
  paymentSummary: 'امکان پرداخت درب منزل',
  previewNotice:
    'پیش‌نمایش طراحی؛ محصولات، مشخصات و قیمت‌ها نمونه هستند و پرداخت واقعی فعال نیست.',
  logoUrl: `${import.meta.env.BASE_URL}assets/aistudio/731736193_18032912534644404_796404110602835877_n_0e7a6ffd.jpg`,
  palette: {
    primary: '#936b28',
    primaryHover: '#78551d',
    primarySoft: 'rgba(182, 138, 63, 0.14)',
    accentGold: '#d9b980',
    secondary: '#1f5c4d',
    background: '#f7f5f1',
    surface: '#ffffff',
    surfaceAlt: '#f0ece4',
    text: '#161513',
    muted: '#5f5950',
    border: '#e3dcd0',
    dark: '#141417',
    darkElevated: '#201f24',
  },
  searchKeywords: [
    'نظم‌دهنده یخچال',
    'استند ادویه',
    'باکس لباس',
    'ارگانایزر آرایشی',
    'قفسه زیر سینک',
    'ظروف حبوبات',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-accent-gold', palette.accentGold);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
