import type { CategoryId } from './categories';

import heroBlackshireImg from '../assets/images/hero_blackshire_activewear_1796807219050.jpg';
import seamlessBlackSetImg from '../assets/images/product_seamless_black_set_1796807219382.jpg';
import sculptCropSetImg from '../assets/images/product_crop_legging_set_1796807219572.jpg';
import hoodieJoggerSetImg from '../assets/images/product_hoodie_jogger_set_1796807220431.jpg';
import yogaFlareSetImg from '../assets/images/product_yoga_flare_set_1796807220312.jpg';
import gymZipJacketImg from '../assets/images/product_gym_jacket_zip_1796807222622.jpg';
import sportsBraCrossSvg from '../assets/images/product_sports_bra_cross.svg';
import gymDuffelBagSvg from '../assets/images/product_gym_duffel_bag.svg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface CollectionLine {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-seamless',
    eyebrow: 'کلکسیون جدید بلک‌شایر اسپرت',
    title: 'ست‌های ورزشی سیملس زنانه',
    subtitle: 'طراحی شیک، راحت و فرم‌دهنده برای تمرینات باشگاهی، فیتنس و استایل اسپرت روزمره',
    ctaLabel: 'مشاهده ست Aura',
    targetProductId: 'bs-seamless-aura-set',
    image: heroBlackshireImg,
    gradientBg: 'from-[#090a0d] via-[#13151a] to-[#1e222b]',
  },
  {
    id: 'slide-sculpt',
    eyebrow: 'تناسب و آزادی حرکت',
    title: 'ست‌های کراپ و لگینگ Sculpt Fit',
    subtitle: 'دوخت بدون سایش، پارچه تنفس‌پذیر و کمرپهن ثابت در تمام تمرینات قدرتی و کششی',
    ctaLabel: 'بررسی ست‌های ورزشی',
    targetCategory: 'sets',
    image: sculptCropSetImg,
    gradientBg: 'from-[#0c0d10] via-[#1a1d24] to-[#272b36]',
  },
  {
    id: 'slide-athleisure',
    eyebrow: 'از باشگاه تا استایل روزمره',
    title: 'هودی کراپ و جاگر Obsidian',
    subtitle: 'پارچه دورس لطیف با گرماژ متعادل برای مسیر باشگاه، ریکاوری و استایل اسپرت شهری',
    ctaLabel: 'مشاهده هودی و جاگر',
    targetProductId: 'bs-obsidian-hoodie-set',
    image: hoodieJoggerSetImg,
    gradientBg: 'from-[#0c0d10] via-[#16181f] to-[#232730]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-sets',
    tag: 'فروش ویژه ست',
    title: 'ست‌های سیملس باشگاه',
    subtitle: 'کشسانی چهارجهته و راحت',
    categoryId: 'sets',
    image: seamlessBlackSetImg,
    surfaceGradient: 'from-[#0e1014] via-[#1a1d24] to-[#2b303c]',
  },
  {
    id: 'quad-leggings',
    tag: 'فرم‌دهی و راحتی',
    title: 'لگینگ فلر و بایکر',
    subtitle: 'مناسب پیلاتس و بدنسازی',
    categoryId: 'leggings',
    image: yogaFlareSetImg,
    surfaceGradient: 'from-[#12141a] via-[#1f232c] to-[#343a46]',
  },
  {
    id: 'quad-tops',
    tag: 'حمایت مطمئن',
    title: 'تاپ، کراپ و نیم‌تنه',
    subtitle: 'تنفس‌پذیر و ضدتعریق',
    categoryId: 'tops',
    image: sportsBraCrossSvg,
    surfaceGradient: 'from-[#0c0d10] via-[#191b22] to-[#282c36]',
  },
  {
    id: 'quad-hoodies',
    tag: 'کژوال اسپرت',
    title: 'کت زیپ‌دار و جاگر',
    subtitle: 'استایل شیک روزمره',
    categoryId: 'hoodies',
    image: gymZipJacketImg,
    surfaceGradient: 'from-[#111318] via-[#1d2028] to-[#2e333f]',
  },
];

export const PARTNER_BRANDS_ROW_1: CollectionLine[] = [
  { id: 'c-seamless', name: 'Blackshire Seamless', subtitle: 'بافت یکپارچه بدون درز' },
  { id: 'c-sculpt', name: 'Sculpt Fit', subtitle: 'برش آناتومیک فرم‌دهنده' },
  { id: 'c-studio', name: 'Studio Pilates', subtitle: 'پارچه لطیف برای یوگا و کشش' },
  { id: 'c-obsidian', name: 'Obsidian Fleece', subtitle: 'هودی و جاگر دورس پنبه‌ای' },
  { id: 'c-aero', name: 'Aero Zip', subtitle: 'کت‌های تمرینی سبک و سریع‌خشک' },
  { id: 'c-power', name: 'Power Core', subtitle: 'لگینگ کمرپهن تمرینات قدرتی' },
];

export const PARTNER_BRANDS_ROW_2: CollectionLine[] = [
  { id: 'c-dryfit', name: 'Dry-Fit Pro', subtitle: 'دفع رطوبت و تنفس‌پذیری بالا' },
  { id: 'c-fourway', name: '4-Way Stretch', subtitle: 'کشسانی چهارجهته آزاد' },
  { id: 'c-pulse', name: 'Pulse Biker', subtitle: 'شلوارک‌های تمرینی ضدلغزش' },
  { id: 'c-urban', name: 'Urban Pump', subtitle: 'تیشرت‌های اورسایز باشگاهی' },
  { id: 'c-onyx', name: 'Onyx Carry', subtitle: 'ساک و اکسسوری تمرین' },
  { id: 'c-everyday', name: 'Move Everyday', subtitle: 'استایل اسپرت روزمره بانوان' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-gym-sets',
    title: 'ست‌های بدنسازی و فیتنس',
    subtitle: 'نیم‌تنه، کراپ‌تاپ و لگینگ‌های کمرپهن',
    categoryId: 'sets',
    image: seamlessBlackSetImg,
  },
  {
    id: 'spot-accessories',
    title: 'ساک و اکسسوری باشگاه',
    subtitle: 'همراه شیک و کاربردی جلسات تمرینی شما',
    categoryId: 'accessories',
    image: gymDuffelBagSvg,
  },
];
