export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  silver: string;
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
  previewNotice: string;
  logoUrl: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'blackshire-sport',
  persianName: 'بلک‌شایر اسپرت',
  latinName: 'Blackshire Sport',
  domainTitle: 'پوشاک و ست‌های ورزشی زنانه',
  slogan: 'استایل، راحتی و قدرت در هر حرکت',
  description:
    'پیش‌نمایش فروشگاه اینترنتی بلک‌شایر اسپرت — فروش آنلاین انواع پوشاک و ست‌های ورزشی زنانه با تمرکز بر طراحی‌های شیک، راحت و کاربردی، مناسب تمرینات باشگاهی، فیتنس، یوگا و استایل اسپرت روزمره.',
  previewNotice: 'پیش‌نمایش طراحی؛ محصولات، قیمت‌ها و مشخصات ارائه‌شده نمونه هستند.',
  logoUrl: `${import.meta.env.BASE_URL}assets/aistudio/825276846_17966066754192761_3893234945802010239_n_bb611cf6.jpg`,
  palette: {
    primary: '#1c1e24',
    primaryHover: '#0c0d10',
    primarySoft: 'rgba(28, 30, 36, 0.08)',
    secondary: '#475569',
    silver: '#d4d8e0',
    background: '#f6f7f9',
    surface: '#ffffff',
    surfaceAlt: '#eceef2',
    text: '#111318',
    muted: '#5b6270',
    border: '#dfe3ea',
    dark: '#0c0d10',
    darkElevated: '#17191f',
  },
  searchKeywords: [
    'ست سیملس',
    'لگینگ کمرپهن',
    'کراپ‌تاپ ورزشی',
    'هودی و جاگر',
    'شلوارک بایکر',
    'سوتین ورزشی',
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
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-silver', palette.silver);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
