export type CategoryId =
  | 'all'
  | 'kitchen'
  | 'cabinet'
  | 'closet'
  | 'vanity'
  | 'practical';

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
    description: 'نمایش تمام کالاهای نظم‌دهنده و کاربردی خانه در پیش‌نمایش نظم‌کده',
  },
  {
    id: 'kitchen',
    title: 'آشپزخانه و یخچال',
    shortTitle: 'آشپزخانه',
    description: 'نظم‌دهنده‌های شفاف یخچال، استند ادویه، ارگانایزر کشو و ظروف حبوبات',
  },
  {
    id: 'cabinet',
    title: 'کابینت و زیر سینک',
    shortTitle: 'کابینت',
    description: 'قفسه‌های کشویی دوطبقه و آبچکان‌های کم‌جا برای بهینه‌سازی فضای کابینت',
  },
  {
    id: 'closet',
    title: 'کمد و نظم لباس',
    shortTitle: 'کمد لباس',
    description: 'باکس‌های تاشوی کتان با فریم فلزی برای چیدمان مرتب کمد و جهیزیه',
  },
  {
    id: 'vanity',
    title: 'آرایشی و میز تحریر',
    shortTitle: 'آرایشی',
    description: 'ارگانایزرهای شفاف درب‌دار برای محصولات مراقبت پوستی و لوازم میز',
  },
  {
    id: 'practical',
    title: 'خلاقانه و روزمره',
    shortTitle: 'خلاقانه',
    description: 'ابزارهای هوشمندانه و کاربردی برای مدیریت سیم و مرتب‌سازی محیط خانه',
  },
];
