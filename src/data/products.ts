import type { CategoryId } from './categories';

import seamlessBlackSetImg from '../assets/images/product_seamless_black_set_1796807219382.jpg';
import sculptCropSetImg from '../assets/images/product_crop_legging_set_1796807219572.jpg';
import hoodieJoggerSetImg from '../assets/images/product_hoodie_jogger_set_1796807220431.jpg';
import yogaFlareSetImg from '../assets/images/product_yoga_flare_set_1796807220312.jpg';
import gymZipJacketImg from '../assets/images/product_gym_jacket_zip_1796807222622.jpg';
import bikerShortSetSvg from '../assets/images/product_biker_short_set.svg';
import oversizeTeeSvg from '../assets/images/product_oversize_tee.svg';
import sportsBraCrossSvg from '../assets/images/product_sports_bra_cross.svg';
import gymDuffelBagSvg from '../assets/images/product_gym_duffel_bag.svg';
import trainingAccessoriesSvg from '../assets/images/product_training_accessories.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'bs-seamless-aura-set',
    title: 'ست ورزشی زنانه سیملس کبریتی بلک‌شایر مدل Aura',
    englishModel: 'Blackshire Seamless Aura Set',
    brandName: 'Blackshire Sport',
    categoryId: 'sets',
    categoryLabel: 'ست‌های ورزشی',
    image: seamlessBlackSetImg,
    gallery: [seamlessBlackSetImg, sportsBraCrossSvg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد ویژه',
    bestSellerRank: 1,
    shortDescription:
      'ست دو تکه نیم‌تنه و لگینگ کمرپهن بدون درز با بافت کبریتی، فرم‌دهی متناسب و کشسانی چهارجهته.',
    fullDescription:
      'ست نمونه Aura از کلکسیون سیملس بلک‌شایر اسپرت برای تمرینات بدنسازی، فیتنس و تمرینات باوزنه طراحی شده است. کمرپهن دو لایه لگینگ هنگام حرکات اسکات و کششی ثابت می‌ماند و پارچه تنفس‌پذیر با بافت کبریتی لطیف مانع از تجمع رطوبت می‌شود. مشخصات و قیمت این صفحه به‌صورت نمونه برای پیش‌نمایش درج شده‌اند.',
    variants: [
      {
        id: 'aura-onyx-s',
        label: 'مشکی مات · سایز S',
        colorName: 'مشکی مات',
        colorHex: '#14161b',
        optionGroupLabel: 'سایز',
        optionValue: 'S (۳۶ تا ۳۸)',
        price: 2480000,
        originalPrice: 2890000,
        stock: 9,
        image: seamlessBlackSetImg,
      },
      {
        id: 'aura-onyx-m',
        label: 'مشکی مات · سایز M',
        colorName: 'مشکی مات',
        colorHex: '#14161b',
        optionGroupLabel: 'سایز',
        optionValue: 'M (۳۸ تا ۴۰)',
        price: 2480000,
        originalPrice: 2890000,
        stock: 12,
        image: seamlessBlackSetImg,
      },
      {
        id: 'aura-charcoal-l',
        label: 'ذغالی دودی · سایز L',
        colorName: 'ذغالی دودی',
        colorHex: '#3f4451',
        optionGroupLabel: 'سایز',
        optionValue: 'L (۴۰ تا ۴۲)',
        price: 2540000,
        stock: 0,
        image: seamlessBlackSetImg,
      },
    ],
    specs: [
      { label: 'نوع ست', value: 'ست دو تکه شامل نیم‌تنه ورزشی و لگینگ کمرپهن' },
      { label: 'الیاف و بافت', value: 'نایلون میکرواستریچ کبریتی و اسپندکس (نمونه طراحی)' },
      { label: 'کشسانی و فیت', value: 'کشسانی چهارجهته بدون درز آزاردهنده (Seamless)' },
      { label: 'کاربرد پیشنهادی', value: 'بدنسازی، فیتنس، تمرینات استقامتی و پیلاتس' },
      { label: 'نگهداری و شست‌وشو', value: 'شست‌وشو با آب سرد تا ۳۰ درجه و خشک‌کردن در سایه' },
    ],
    faqs: [
      {
        question: 'آیا لگینگ این ست در تمرینات اسکات بدن‌نما می‌شود؟',
        answer: 'در طراحی نمونه از پارچه با تراکم بالا و کمرپهن دولایه در نظر گرفته شده است تا در حرکات کششی و اسکات پوشش کامل داشته باشد.',
      },
      {
        question: 'چطور سایز مناسب را انتخاب کنم؟',
        answer: 'در فیت جذبی استاندارد، سایز S برای ۳۶ تا ۳۸، M برای ۳۸ تا ۴۰ و L برای ۴۰ تا ۴۲ در نظر گرفته شده است.',
      },
    ],
  },
  {
    id: 'bs-sculpt-crop-set',
    title: 'ست کراپ‌تاپ آستین‌بلند و لگینگ بلک‌شایر مدل Sculpt Fit',
    englishModel: 'Blackshire Sculpt Fit Set',
    brandName: 'Blackshire Sport',
    categoryId: 'sets',
    categoryLabel: 'ست‌های ورزشی',
    image: sculptCropSetImg,
    gallery: [sculptCropSetImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 2,
    shortDescription:
      'کراپ‌تاپ رگلان آستین‌بلند با خطوط فرم‌دهنده و لگینگ فاق‌بلند مات مناسب باشگاه و استایل روزمره.',
    fullDescription:
      'ست Sculpt Fit با برش‌های آناتومیک و دوخت فلت‌لاک بدون سایش، آزادی حرکت کامل را در تمرینات بالاتنه و تمرینات هوازی فراهم می‌کند. اطلاعات ارائه‌شده برای نمایش ساختار فروشگاه نمونه بلک‌شایر اسپرت ثبت شده است.',
    variants: [
      {
        id: 'sculpt-slate-s',
        label: 'طوسی گرافیتی · سایز S',
        colorName: 'طوسی گرافیتی',
        colorHex: '#4b5260',
        optionGroupLabel: 'سایز',
        optionValue: 'S (۳۶ تا ۳۸)',
        price: 2790000,
        originalPrice: 3150000,
        stock: 7,
        image: sculptCropSetImg,
      },
      {
        id: 'sculpt-slate-m',
        label: 'طوسی گرافیتی · سایز M',
        colorName: 'طوسی گرافیتی',
        colorHex: '#4b5260',
        optionGroupLabel: 'سایز',
        optionValue: 'M (۳۸ تا ۴۰)',
        price: 2790000,
        originalPrice: 3150000,
        stock: 11,
        image: sculptCropSetImg,
      },
      {
        id: 'sculpt-obsidian-l',
        label: 'مشکی کربنی · سایز L',
        colorName: 'مشکی کربنی',
        colorHex: '#181a20',
        optionGroupLabel: 'سایز',
        optionValue: 'L (۴۰ تا ۴۲)',
        price: 2850000,
        stock: 4,
        image: sculptCropSetImg,
      },
    ],
    specs: [
      { label: 'اجزای ست', value: 'کراپ‌تاپ آستین‌بلند یقه گرد + لگینگ فاق‌بلند' },
      { label: 'نوع دوخت', value: 'دوخت مسطح ضدسایش (Flatlock) در سرشانه و فاق' },
      { label: 'تنفس‌پذیری', value: 'پارچه فنی سریع‌خشک مناسب تمرینات پرفشار' },
      { label: 'جنس پارچه', value: 'پلی‌آمید مات با تراکم کشسان' },
    ],
    faqs: [
      {
        question: 'آیا کراپ‌تاپ هنگام حرکت دست‌ها بالا می‌رود؟',
        answer: 'نوار کشی پهن در لبه پایین کراپ باعث می‌شود تاپ حین تمرین ثابت بماند.',
      },
    ],
  },
  {
    id: 'bs-obsidian-hoodie-set',
    title: 'ست هودی کراپ و جاگر اسپرت بلک‌شایر مدل Obsidian',
    englishModel: 'Blackshire Obsidian Track Set',
    brandName: 'Blackshire Sport',
    categoryId: 'hoodies',
    categoryLabel: 'هودی، جاگر و سویشرت',
    image: hoodieJoggerSetImg,
    gallery: [hoodieJoggerSetImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'ست هودی کلاه‌دار کراپ و شلوار جاگر دورس لطیف با مچ کشی و جیب‌های کاربردی.',
    fullDescription:
      'ست Obsidian برای مسیر رفت‌وآمد باشگاه، ریکاوری پس از تمرین و استایل اسپرت روزمره طراحی شده است. دورس پنبه‌ای با گرماژ متعادل، گرما و تنفس‌پذیری هم‌زمان ایجاد می‌کند.',
    variants: [
      {
        id: 'obsidian-black-m',
        label: 'مشکی جت · سایز M',
        colorName: 'مشکی جت',
        colorHex: '#111318',
        optionGroupLabel: 'سایز',
        optionValue: 'M (۳۸ تا ۴۰)',
        price: 3250000,
        originalPrice: 3680000,
        stock: 8,
        image: hoodieJoggerSetImg,
      },
      {
        id: 'obsidian-black-l',
        label: 'مشکی جت · سایز L',
        colorName: 'مشکی جت',
        colorHex: '#111318',
        optionGroupLabel: 'سایز',
        optionValue: 'L (۴۰ تا ۴۲)',
        price: 3250000,
        originalPrice: 3680000,
        stock: 6,
        image: hoodieJoggerSetImg,
      },
      {
        id: 'obsidian-smoke-s',
        label: 'دودی متالیک · سایز S',
        colorName: 'دودی متالیک',
        colorHex: '#333844',
        optionGroupLabel: 'سایز',
        optionValue: 'S (۳۶ تا ۳۸)',
        price: 3190000,
        stock: 5,
        image: hoodieJoggerSetImg,
      },
    ],
    specs: [
      { label: 'اجزای ست', value: 'هودی کلاه‌دار کراپ + شلوار جاگر جیب‌دار' },
      { label: 'جنس پارچه', value: 'دورس سه‌نخ پنبه‌ای لطیف (نمونه پیش‌نمایش)' },
      { label: 'برش و فیت', value: 'آزاد و راحت (Relaxed Athletic Fit)' },
      { label: 'کاربرد', value: 'گرم‌کردن، استایل خیابانی اسپرت و روزمره' },
    ],
    faqs: [
      {
        question: 'آیا پارچه این ست بعد از شست‌وشو پرز می‌دهد؟',
        answer: 'در مشخصات نمونه از پارچه با سطح صاف و مقاوم در برابر سایش روزمره استفاده شده است.',
      },
    ],
  },
  {
    id: 'bs-pearl-yoga-flare-set',
    title: 'ست یوگا و پیلاتس تاپ بندی و لگینگ فلر مدل Studio',
    englishModel: 'Blackshire Studio Flare Set',
    brandName: 'Blackshire Sport',
    categoryId: 'leggings',
    categoryLabel: 'لگینگ و شلوارک',
    image: yogaFlareSetImg,
    gallery: [yogaFlareSetImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'ست لطیف با بندهای ظریف، کاپ قابل جداسازی و شلوار لگینگ دم‌پا گشاد (Flare) فاق‌بلند.',
    fullDescription:
      'ست Studio با بافت نرم ابریشمی و لمس کره‌ای (Buttery Soft) برای تمرینات پیلاتس، یوگا، کشش و پیاده‌روی سبک ساخته شده است. دم‌پای فلر لگینگ جلوه‌ای کشیده و خوش‌فرم در استایل ایجاد می‌کند.',
    variants: [
      {
        id: 'studio-pearl-s',
        label: 'نقره‌ای یخی · سایز S',
        colorName: 'نقره‌ای یخی',
        colorHex: '#cbd5e1',
        optionGroupLabel: 'سایز',
        optionValue: 'S (۳۶ تا ۳۸)',
        price: 2590000,
        originalPrice: 2950000,
        stock: 10,
        image: yogaFlareSetImg,
      },
      {
        id: 'studio-pearl-m',
        label: 'نقره‌ای یخی · سایز M',
        colorName: 'نقره‌ای یخی',
        colorHex: '#cbd5e1',
        optionGroupLabel: 'سایز',
        optionValue: 'M (۳۸ تا ۴۰)',
        price: 2590000,
        originalPrice: 2950000,
        stock: 9,
        image: yogaFlareSetImg,
      },
      {
        id: 'studio-ash-l',
        label: 'خاکستری سربی · سایز L',
        colorName: 'خاکستری سربی',
        colorHex: '#64748b',
        optionGroupLabel: 'سایز',
        optionValue: 'L (۴۰ تا ۴۲)',
        price: 2590000,
        stock: 4,
        image: yogaFlareSetImg,
      },
    ],
    specs: [
      { label: 'مدل شلوار', value: 'لگینگ فاق‌بلند دم‌پا فلر (Flare Leg)' },
      { label: 'تاپ همراه', value: 'نیم‌تنه بندی ظریف دارای پد متحرک' },
      { label: 'احساس پارچه', value: 'نرم و مات با کشسانی یکنواخت بدون فشار اضافه' },
      { label: 'مناسب برای', value: 'پیلاتس، یوگا، باله تناسب اندام و استایل کژوال' },
    ],
    faqs: [
      {
        question: 'آیا پدهای نیم‌تنه قابل خارج کردن هستند؟',
        answer: 'بله، پدهای سبک داخلی از درز جانبی به‌راحتی جدا یا جایگزین می‌شوند.',
      },
    ],
  },
  {
    id: 'bs-graphite-zip-jacket-set',
    title: 'ست کت زیپ‌دار فرم‌دهنده و شلوارک بایکر مدل Aero Zip',
    englishModel: 'Blackshire Aero Zip Kit',
    brandName: 'Blackshire Sport',
    categoryId: 'hoodies',
    categoryLabel: 'هودی، جاگر و سویشرت',
    image: gymZipJacketImg,
    gallery: [gymZipJacketImg, bikerShortSetSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'کت تمرینی زیپ کامل با برش کمر باریک، جای انگشت شست سرآستین و شلوارک بایکر جیب‌دار.',
    fullDescription:
      'Aero Zip برای تمرینات سرعتی، دویدن و کراس‌فیت طراحی شده است. زیپ فلزی نقره‌ای تمام‌قد، تنظیم دمای بدن هنگام گرم‌کردن و اوج تمرین را ساده می‌کند.',
    variants: [
      {
        id: 'aero-graphite-s',
        label: 'گرافیتی تیره · سایز S',
        colorName: 'گرافیتی تیره',
        colorHex: '#2c313c',
        optionGroupLabel: 'سایز',
        optionValue: 'S (۳۶ تا ۳۸)',
        price: 2940000,
        originalPrice: 3350000,
        stock: 8,
        image: gymZipJacketImg,
      },
      {
        id: 'aero-graphite-m',
        label: 'گرافیتی تیره · سایز M',
        colorName: 'گرافیتی تیره',
        colorHex: '#2c313c',
        optionGroupLabel: 'سایز',
        optionValue: 'M (۳۸ تا ۴۰)',
        price: 2940000,
        originalPrice: 3350000,
        stock: 11,
        image: gymZipJacketImg,
      },
    ],
    specs: [
      { label: 'اجزای ست', value: 'کت زیپ‌دار یقه ایستاده + شلوارک بایکر فاق‌بلند' },
      { label: 'جزئیات طراحی', value: 'حلقه انگشت شست سرآستین و زیپ تمام‌قد فلزی' },
      { label: 'جیب کاربردی', value: 'جیب مخفی جانبی روی شلوارک برای گوشی یا کلید' },
      { label: 'تنظیم رطوبت', value: 'پارچه تنفس‌پذیر و ضدتعریق سریع‌خشک' },
    ],
    faqs: [
      {
        question: 'آیا کت زیپ‌دار بدون شلوارک هم قابل پوشیدن است؟',
        answer: 'بله، برش کمر کت به گونه‌ای است که با انواع لگینگ و شلوارهای ورزشی نیز ست می‌شود.',
      },
    ],
  },
  {
    id: 'bs-biker-short-set',
    title: 'ست تاپ پشت‌ضربدری و شلوارک بایکر بلک‌شایر مدل Pulse',
    englishModel: 'Blackshire Pulse Biker Set',
    brandName: 'Blackshire Sport',
    categoryId: 'leggings',
    categoryLabel: 'لگینگ و شلوارک',
    image: bikerShortSetSvg,
    gallery: [bikerShortSetSvg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'ست سبک و خنک مناسب تمرینات هوازی، دوچرخه‌سواری سالنی و تمرینات تابستانی.',
    fullDescription:
      'ست Pulse با شلوارک بایکر ضدلغزش و تاپ راحت تنفس‌پذیر، گزینه‌ای کاربردی برای تمرینات پرانرژی و روزهای گرم است.',
    variants: [
      {
        id: 'pulse-onyx-s',
        label: 'مشکی اونیکس · سایز S',
        colorName: 'مشکی اونیکس',
        colorHex: '#14161b',
        optionGroupLabel: 'سایز',
        optionValue: 'S (۳۶ تا ۳۸)',
        price: 1890000,
        originalPrice: 2150000,
        stock: 10,
        image: bikerShortSetSvg,
      },
      {
        id: 'pulse-onyx-m',
        label: 'مشکی اونیکس · سایز M',
        colorName: 'مشکی اونیکس',
        colorHex: '#14161b',
        optionGroupLabel: 'سایز',
        optionValue: 'M (۳۸ تا ۴۰)',
        price: 1890000,
        stock: 7,
        image: bikerShortSetSvg,
      },
    ],
    specs: [
      { label: 'قد شلوارک', value: '۶ اینچ (بالای زانو) با لبه ثابت بدون جمع‌شدن' },
      { label: 'حمایت تاپ', value: 'حمایت متوسط با پشت ضربدری آزاد' },
      { label: 'کاربرد', value: 'اسپینینگ، دویدن، HIIT و تمرینات هوازی' },
    ],
    faqs: [
      {
        question: 'آیا لبه پایین شلوارک حین دویدن بالا می‌رود؟',
        answer: 'در طراحی نمونه از دوخت کشسان یکپارچه در لبه ران استفاده شده تا ثابت بماند.',
      },
    ],
  },
  {
    id: 'bs-cross-back-bra',
    title: 'سوتین ورزشی پشت‌ضربدری فرم‌دهنده مدل Core Support',
    englishModel: 'Blackshire Core Sports Bra',
    brandName: 'Blackshire Sport',
    categoryId: 'tops',
    categoryLabel: 'تاپ، کراپ و نیم‌تنه',
    image: sportsBraCrossSvg,
    gallery: [sportsBraCrossSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 7,
    shortDescription:
      'نیم‌تنه ورزشی با کش پهن حمایتی زیر سینه، پشت ضربدری زیبا و پدهای قابل جابه‌جایی.',
    fullDescription:
      'Core Support تعادل دقیقی بین حمایت و زیبایی ایجاد می‌کند و هم به‌عنوان لایه اصلی تمرین و هم زیر تیشرت‌های آزاد ورزشی کاربرد دارد.',
    variants: [
      {
        id: 'core-bra-black-s',
        label: 'مشکی · سایز S',
        colorName: 'مشکی',
        colorHex: '#15171d',
        optionGroupLabel: 'سایز',
        optionValue: 'S (کاپ ۷۰ تا ۷۵)',
        price: 1180000,
        originalPrice: 1390000,
        stock: 15,
        image: sportsBraCrossSvg,
      },
      {
        id: 'core-bra-black-m',
        label: 'مشکی · سایز M',
        colorName: 'مشکی',
        colorHex: '#15171d',
        optionGroupLabel: 'سایز',
        optionValue: 'M (کاپ ۷۵ تا ۸۰)',
        price: 1180000,
        stock: 12,
        image: sportsBraCrossSvg,
      },
    ],
    specs: [
      { label: 'سطح حمایت', value: 'متوسط رو به بالا (Medium-High Impact)' },
      { label: 'نوار زیر سینه', value: 'کش کبریتی پهن ۳.۵ سانتی‌متری ضدلغزش' },
      { label: 'جنس آستر', value: 'تنفس‌پذیر و ضدحساسیت پوستی' },
    ],
    faqs: [
      {
        question: 'آیا برای دویدن و تمرینات پرشی مناسب است؟',
        answer: 'بله، کش پهن زیر سینه و بندهای ضربدری ثبات خوبی هنگام تمرینات پرتحرک ایجاد می‌کنند.',
      },
    ],
  },
  {
    id: 'bs-oversize-training-tee',
    title: 'تیشرت ورزشی اورسایز زنانه بلک‌شایر مدل Urban Pump',
    englishModel: 'Blackshire Urban Oversize Tee',
    brandName: 'Blackshire Sport',
    categoryId: 'tops',
    categoryLabel: 'تاپ، کراپ و نیم‌تنه',
    image: oversizeTeeSvg,
    gallery: [oversizeTeeSvg],
    hasVariants: true,
    bestSellerRank: 8,
    shortDescription:
      'تیشرت سرشانه‌افتاده سبک از ترکیب پنبه و مودال، مناسب پوشیدن روی لگینگ و ست‌های باشگاهی.',
    fullDescription:
      'Urban Pump با تن‌خور آزاد و بافت نرم و خنک، انتخابی محبوب برای بانوانی است که در تمرینات بدنسازی یا استایل کژوال شهری به دنبال راحتی بیشتر هستند.',
    variants: [
      {
        id: 'urban-tee-charcoal-1',
        label: 'ذغالی سنگ‌شور · سایز ۱ (S-M)',
        colorName: 'ذغالی سنگ‌شور',
        colorHex: '#2b303a',
        optionGroupLabel: 'سایز / برش',
        optionValue: 'سایز ۱ (مناسب ۳۶ تا ۴۰)',
        price: 1290000,
        stock: 14,
        image: oversizeTeeSvg,
      },
      {
        id: 'urban-tee-charcoal-2',
        label: 'ذغالی سنگ‌شور · سایز ۲ (L-XL)',
        colorName: 'ذغالی سنگ‌شور',
        colorHex: '#2b303a',
        optionGroupLabel: 'سایز / برش',
        optionValue: 'سایز ۲ (مناسب ۴۰ تا ۴۶)',
        price: 1290000,
        stock: 9,
        image: oversizeTeeSvg,
      },
    ],
    specs: [
      { label: 'تن‌خور', value: 'آزاد و باکسی (Dropped Shoulder Oversize)' },
      { label: 'الیاف', value: 'ترکیب پنبه شانه‌شده و الیاف مودال تنفس‌پذیر' },
      { label: 'ست پیشنهادی', value: 'هماهنگ با لگینگ سیملس و شلوارک بایکر' },
    ],
    faqs: [
      {
        question: 'آیا فرم یقه بعد از شست‌وشو شل می‌شود؟',
        answer: 'یقه با کشباف ضخیم تقویت شده تا فرم استاندارد خود را حفظ کند.',
      },
    ],
  },
  {
    id: 'bs-gym-duffel-bag',
    title: 'ساک ورزشی و باشگاهی زنانه بلک‌شایر مدل Onyx Carry',
    englishModel: 'Blackshire Onyx Duffel',
    brandName: 'Blackshire Sport',
    categoryId: 'accessories',
    categoryLabel: 'اکسسوری باشگاه',
    image: gymDuffelBagSvg,
    gallery: [gymDuffelBagSvg],
    hasVariants: false,
    bestSellerRank: 9,
    shortDescription:
      'ساک باشگاه ضدآب سبک با محفظه مجزای کفش، جیب زیپ‌دار جلو و یراق‌آلات فلزی نقره‌ای.',
    fullDescription:
      'ساک ورزشی Onyx Carry تمام وسایل باشگاه، لباس تمرین، کفش و بطری آب را با نظم کامل در ابعادی خوش‌دست جای می‌دهد و با تمام ست‌های تیره و روشن بلک‌شایر هماهنگ است.',
    variants: [
      {
        id: 'duffel-onyx-28l',
        label: 'مشکی مات · ظرفیت ۲۸ لیتر',
        colorName: 'مشکی مات',
        colorHex: '#16181f',
        optionGroupLabel: 'ظرفیت',
        optionValue: '۲۸ لیتر · ابعاد ۴۸×۲۵×۲۴ سانتی‌متر',
        price: 2150000,
        originalPrice: 2450000,
        stock: 11,
        image: gymDuffelBagSvg,
      },
    ],
    specs: [
      { label: 'ظرفیت', value: '۲۸ لیتر مناسب وسایل روزانه باشگاه' },
      { label: 'جنس رویه', value: 'برزنت فنی مقاوم در برابر رطوبت و خط‌وخش' },
      { label: 'بخش‌بندی داخلی', value: 'محفظه تفکیک کفش + جیب لباس خیس + بند دوشی' },
    ],
    faqs: [
      {
        question: 'آیا برای قرار دادن مت یوگا هم فضا دارد؟',
        answer: 'بندهای قابل تنظیم روی بدنه امکان بستن مت یوگا یا حوله را فراهم می‌کنند.',
      },
    ],
  },
  {
    id: 'bs-training-kit-accessories',
    title: 'پکیج اکسسوری تمرین بلک‌شایر (کلاه، جوراب و بطری)',
    englishModel: 'Blackshire Studio Kit',
    brandName: 'Blackshire Sport',
    categoryId: 'accessories',
    categoryLabel: 'اکسسوری باشگاه',
    image: trainingAccessoriesSvg,
    gallery: [trainingAccessoriesSvg],
    hasVariants: false,
    shortDescription:
      'مجموعه سه‌گانه شامل کلاه کپ ورزشی، جوراب ساق‌دار کبریتی و بطری عایق مات.',
    fullDescription:
      'یک پکیج تکمیلی برای استایل کامل باشگاه و فضای باز شامل جوراب نخی کبریتی با کفی حوله‌ای، کلاه کپ سبک قابل تنظیم و بطری استیل مشکی مات.',
    variants: [
      {
        id: 'kit-std-free',
        label: 'ست مشکی / سفید · فری‌سایز',
        colorName: 'مشکی و سفید',
        colorHex: '#181a20',
        optionGroupLabel: 'سایز',
        optionValue: 'فری‌سایز (جوراب ۳۶ تا ۴۱)',
        price: 1420000,
        stock: 18,
        image: trainingAccessoriesSvg,
      },
    ],
    specs: [
      { label: 'اقلام پکیج', value: '۱ عدد کلاه کپ + ۱ جفت جوراب تمرینی + ۱ عدد بطری ۶۵۰ میل' },
      { label: 'جنس جوراب', value: 'نخ پنبه‌ای با کش ساق‌بلند بدون رد انداختن' },
      { label: 'جنس بطری', value: 'بدنه مات دوجداره با درب پیچی آب‌بندی‌شده' },
    ],
    faqs: [],
  },
  {
    id: 'bs-highrise-compression-legging',
    title: 'لگینگ ورزشی فاق‌بلند فرم‌دهنده بلک‌شایر مدل Power Core',
    englishModel: 'Blackshire Power Core Legging',
    brandName: 'Blackshire Sport',
    categoryId: 'leggings',
    categoryLabel: 'لگینگ و شلوارک',
    image: seamlessBlackSetImg,
    gallery: [seamlessBlackSetImg, sculptCropSetImg],
    hasVariants: true,
    shortDescription:
      'تک‌لگینگ تخصصی بدنسازی با کمرپهن لیفت‌کننده، دوخت بدون سایش و تراکم مات.',
    fullDescription:
      'لگینگ Power Core به‌صورت تک عرضه می‌شود تا به‌راحتی با انواع تاپ، کراپ و تیشرت‌های تمرینی شما ست شود.',
    variants: [
      {
        id: 'power-leg-black-s',
        label: 'مشکی مات · سایز S',
        colorName: 'مشکی مات',
        colorHex: '#14161b',
        optionGroupLabel: 'سایز',
        optionValue: 'S (۳۶ تا ۳۸)',
        price: 1580000,
        originalPrice: 1820000,
        stock: 9,
        image: seamlessBlackSetImg,
      },
      {
        id: 'power-leg-slate-m',
        label: 'طوسی گرافیتی · سایز M',
        colorName: 'طوسی گرافیتی',
        colorHex: '#4b5260',
        optionGroupLabel: 'سایز',
        optionValue: 'M (۳۸ تا ۴۰)',
        price: 1580000,
        stock: 6,
        image: sculptCropSetImg,
      },
    ],
    specs: [
      { label: 'ارتفاع کمر', value: 'فاق بلند (High-Rise) با نوار پهن حمایتی' },
      { label: 'مات بودن پارچه', value: '۱۰۰٪ مات بدون براق‌شدن در کشش شدید' },
      { label: 'کاربرد', value: 'بدنسازی، تی‌آرایکس، دویدن و استایل روزمره' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
