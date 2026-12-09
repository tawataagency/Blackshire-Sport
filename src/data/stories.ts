import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'sparkles'
  | 'dumbbell'
  | 'shirt'
  | 'heartPulse'
  | 'wind'
  | 'flame'
  | 'layers'
  | 'shoppingBag';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-seamless',
    title: 'ست سیملس',
    icon: 'sparkles',
    badge: 'جدید',
    slides: [
      {
        id: 'st-1-1',
        headline: 'ست سیملس کبریتی Aura بلک‌شایر',
        caption: 'بافت لطیف بدون درز با کمرپهن فرم‌دهنده و کشسانی چهارجهته برای تمرینات قدرتی.',
        accentLabel: 'کلکسیون سیملس',
        targetProductId: 'bs-seamless-aura-set',
        gradientClass: 'from-[#0c0d10] via-[#1a1d24] to-[#0c0d10]',
      },
      {
        id: 'st-1-2',
        headline: 'انتخاب رنگ و سایز از S تا L',
        caption: 'در صفحه محصول می‌توانید رنگ، سایز و موجودی نمونه هر گزینه را به‌صورت دقیق بررسی کنید.',
        accentLabel: 'راهنمای انتخاب',
        targetProductId: 'bs-seamless-aura-set',
        gradientClass: 'from-[#111318] via-[#242833] to-[#0c0d10]',
      },
    ],
  },
  {
    id: 'story-sculpt',
    title: 'کراپ و لگ',
    icon: 'dumbbell',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-2-1',
        headline: 'ست کراپ‌تاپ آستین‌بلند و لگینگ Sculpt Fit',
        caption: 'برش آناتومیک و پارچه مات سریع‌خشک مناسب باشگاه، فیتنس و استایل اسپرت روزمره.',
        accentLabel: 'پرفروش‌ترین ست',
        targetProductId: 'bs-sculpt-crop-set',
        gradientClass: 'from-[#12141a] via-[#272b36] to-[#0c0d10]',
      },
    ],
  },
  {
    id: 'story-hoodie',
    title: 'هودی و جاگر',
    icon: 'shirt',
    slides: [
      {
        id: 'st-3-1',
        headline: 'ست هودی کراپ و جاگر Obsidian',
        caption: 'راحتی دورس پنبه‌ای با تن‌خور مدرن برای مسیر باشگاه و استایل خیابانی.',
        accentLabel: 'استایل روزمره',
        targetProductId: 'bs-obsidian-hoodie-set',
        gradientClass: 'from-[#0c0d10] via-[#1e2129] to-[#090a0d]',
      },
    ],
  },
  {
    id: 'story-pilates',
    title: 'ست پیلاتس',
    icon: 'heartPulse',
    slides: [
      {
        id: 'st-4-1',
        headline: 'ست تاپ بندی و لگینگ فلر Studio',
        caption: 'لمس ابریشمی و دم‌پای فلر خوش‌فرم برای کلاس‌های یوگا، پیلاتس و حرکات کششی.',
        accentLabel: 'یوگا و پیلاتس',
        targetProductId: 'bs-pearl-yoga-flare-set',
        gradientClass: 'from-[#16181f] via-[#2f3542] to-[#111318]',
      },
    ],
  },
  {
    id: 'story-jacket',
    title: 'کت زیپ‌دار',
    icon: 'wind',
    badge: 'جدید',
    slides: [
      {
        id: 'st-5-1',
        headline: 'کت زیپ‌دار فرم‌دهنده و بایکر Aero Zip',
        caption: 'یقه ایستاده، حلقه انگشت شست سرآستین و زیپ نقره‌ای تمام‌قد برای تمرینات پرتحرک.',
        accentLabel: 'طراحی جدید',
        targetProductId: 'bs-graphite-zip-jacket-set',
        gradientClass: 'from-[#0e1014] via-[#222630] to-[#0c0d10]',
      },
    ],
  },
  {
    id: 'story-biker',
    title: 'بایکر اسپرت',
    icon: 'flame',
    slides: [
      {
        id: 'st-6-1',
        headline: 'ست تاپ و شلوارک بایکر Pulse',
        caption: 'خنک، سبک و مقاوم در برابر لغزش هنگام تمرینات هوازی و دوچرخه‌سواری سالنی.',
        accentLabel: 'تمرینات هوازی',
        targetProductId: 'bs-biker-short-set',
        gradientClass: 'from-[#101216] via-[#20242c] to-[#0c0d10]',
      },
    ],
  },
  {
    id: 'story-bra',
    title: 'سوتین ورزشی',
    icon: 'layers',
    slides: [
      {
        id: 'st-7-1',
        headline: 'سوتین ورزشی پشت‌ضربدری Core Support',
        caption: 'کش پهن حمایتی زیر سینه همراه با پدهای سبک قابل جابه‌جایی.',
        accentLabel: 'حمایت استاندارد',
        targetProductId: 'bs-cross-back-bra',
        gradientClass: 'from-[#111318] via-[#252932] to-[#0c0d10]',
      },
    ],
  },
  {
    id: 'story-bag',
    title: 'ساک باشگاه',
    icon: 'shoppingBag',
    slides: [
      {
        id: 'st-8-1',
        headline: 'ساک ورزشی Onyx Carry ظرفیت ۲۸ لیتر',
        caption: 'محفظه تفکیک‌شده کفش، یراق نقره‌ای مقاوم و طراحی مینیمال هماهنگ با ست‌های شما.',
        accentLabel: 'اکسسوری باشگاه',
        targetProductId: 'bs-gym-duffel-bag',
        gradientClass: 'from-[#0c0d10] via-[#1c1f26] to-[#090a0d]',
      },
    ],
  },
];
