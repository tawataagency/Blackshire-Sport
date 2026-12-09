export type CategoryId =
  | 'all'
  | 'sets'
  | 'leggings'
  | 'tops'
  | 'hoodies'
  | 'accessories';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه محصولات',
    shortTitle: 'همه',
    description: 'نمایش تمام پوشاک، ست‌های ورزشی و اکسسوری‌های بلک‌شایر اسپرت',
  },
  {
    id: 'sets',
    title: 'ست‌های ورزشی',
    shortTitle: 'ست ورزشی',
    description: 'ست‌های سیملس، کراپ و لگینگ و ست‌های هماهنگ باشگاهی',
  },
  {
    id: 'leggings',
    title: 'لگینگ و شلوارک',
    shortTitle: 'لگینگ',
    description: 'لگینگ‌های کمرپهن فرم‌دهنده، لگینگ فلر یوگا و شلوارک بایکر',
  },
  {
    id: 'tops',
    title: 'تاپ، کراپ و نیم‌تنه',
    shortTitle: 'تاپ و کراپ',
    description: 'سوتین‌های ورزشی حمایتی، کراپ‌تاپ آستین‌بلند و تیشرت اورسایز',
  },
  {
    id: 'hoodies',
    title: 'هودی، جاگر و سویشرت',
    shortTitle: 'هودی و جاگر',
    description: 'ست‌های هودی کراپ و جاگر، کت زیپ‌دار فیتنس و استایل روزمره',
  },
  {
    id: 'accessories',
    title: 'اکسسوری باشگاه',
    shortTitle: 'اکسسوری',
    description: 'ساک ورزشی، جوراب ساق‌دار تمرینی، کلاه و لوازم همراه تمرین',
  },
];
