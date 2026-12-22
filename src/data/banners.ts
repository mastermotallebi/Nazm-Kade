import type { CategoryId } from './categories';

import heroKitchenImg from '../assets/images/hero_kitchen_organizer_1797941606299.jpg';
import fridgeBinsImg from '../assets/images/product_fridge_bins_1797941606325.jpg';
import spiceRackImg from '../assets/images/product_spice_rack_1797941607024.jpg';
import vanityOrganizerImg from '../assets/images/product_vanity_organizer_1797941608796.jpg';
import closetBoxesImg from '../assets/images/product_closet_boxes_1797941608485.jpg';
import slidingRackImg from '../assets/images/product_sliding_rack_1797941609369.jpg';
import cutleryTraySvg from '../assets/images/product_cutlery_tray.svg';
import cableBoxSvg from '../assets/images/product_cable_box.svg';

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

export interface CollectionHighlight {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-kitchen',
    eyebrow: 'واردات مستقیم از چین · ارسال به سراسر ایران',
    title: 'خانه‌ای مرتب، زندگی زیباتر',
    subtitle:
      'نظم‌دهنده‌های خاص خانه و آشپزخانه نظم‌کده با طراحی مینیمال، قیمت مناسب و امکان پرداخت درب منزل.',
    ctaLabel: 'مشاهده نظم‌دهنده‌ها',
    targetCategory: 'kitchen',
    image: heroKitchenImg,
    gradientBg: 'from-[#121215] via-[#1c1a16] to-[#28221a]',
  },
  {
    id: 'slide-spice',
    eyebrow: 'جدیدترین محصولات آشپزخانه و جهیزیه',
    title: 'استندهای گردان و ظروف یکدست',
    subtitle:
      'استند ادویه دوطبقه بامبو، ست‌های شفاف یخچال و ظروف حبوبات برای آشپزخانه‌ای خلوت و کاربردی.',
    ctaLabel: 'بررسی استند ادویه',
    targetProductId: 'nk-spice-rack',
    image: spiceRackImg,
    gradientBg: 'from-[#141417] via-[#211d16] to-[#2b2317]',
  },
  {
    id: 'slide-cabinet',
    eyebrow: 'استفاده هوشمند از فضاهای کوچک',
    title: 'کابینت زیر سینک و کمدهای منظم',
    subtitle:
      'قفسه‌های کشویی دوطبقه و باکس‌های تاشو کتان برای پایان دادن به شلوغی داخل کابینت و کمد لباس.',
    ctaLabel: 'مشاهده قفسه زیر سینک',
    targetProductId: 'nk-sliding-rack',
    image: slidingRackImg,
    gradientBg: 'from-[#141417] via-[#1d1c1a] to-[#2a241a]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-fridge',
    tag: 'آشپزخانه و یخچال',
    title: 'باکس‌های شفاف یخچال',
    subtitle: 'دید واضح و چیدمان لایه‌ای',
    categoryId: 'kitchen',
    image: fridgeBinsImg,
    surfaceGradient: 'from-[#141417] via-[#1f1d19] to-[#3a2d18]',
  },
  {
    id: 'quad-vanity',
    tag: 'جهیزیه و اتاق خواب',
    title: 'ارگانایزر آرایشی درب‌دار',
    subtitle: 'ضدگردوغبار با قاب طلایی',
    categoryId: 'vanity',
    image: vanityOrganizerImg,
    surfaceGradient: 'from-[#171614] via-[#24201a] to-[#47371d]',
  },
  {
    id: 'quad-closet',
    tag: 'کمد و اتاق لباس',
    title: 'باکس تاشوی کتان',
    subtitle: 'فریم فلزی و مقاوم',
    categoryId: 'closet',
    image: closetBoxesImg,
    surfaceGradient: 'from-[#161513] via-[#26221c] to-[#3f3425]',
  },
  {
    id: 'quad-practical',
    tag: 'خلاقانه و روزمره',
    title: 'مدیریت سیم و میز کار',
    subtitle: 'وسایل کاربردی وارداتی',
    categoryId: 'practical',
    image: cableBoxSvg,
    surfaceGradient: 'from-[#141417] via-[#1f1e1b] to-[#332a1d]',
  },
];

export const COLLECTION_HIGHLIGHTS_ROW_1: CollectionHighlight[] = [
  { id: 'c-fridge', name: 'نظم‌دهنده یخچال', subtitle: 'باکس‌های شفاف و کشویی' },
  { id: 'c-spice', name: 'استند ادویه', subtitle: 'گردان و رومیزی بامبو' },
  { id: 'c-sink', name: 'قفسه زیر سینک', subtitle: 'دوطبقه و مقاوم به رطوبت' },
  { id: 'c-jars', name: 'ظروف حبوبات', subtitle: 'شیشه‌ای با درب آب‌بند' },
  { id: 'c-drawer', name: 'تقسیم‌کننده کشو', subtitle: 'ریلی و قابل تنظیم' },
  { id: 'c-dish', name: 'آبچکان کم‌جا', subtitle: 'دارای ناودان تخلیه' },
];

export const COLLECTION_HIGHLIGHTS_ROW_2: CollectionHighlight[] = [
  { id: 'c-closet', name: 'باکس کمد لباس', subtitle: 'کتان تاشو با فریم فلزی' },
  { id: 'c-vanity', name: 'ارگانایزر آرایشی', subtitle: 'درب‌دار و ضدگردوغبار' },
  { id: 'c-cable', name: 'نظم‌دهنده سیم', subtitle: 'مناسب میز کار و TV' },
  { id: 'c-dowry', name: 'پک‌های جهیزیه', subtitle: 'ست‌های یکدست و مینیمال' },
  { id: 'c-cod', name: 'پرداخت درب منزل', subtitle: 'خرید مطمئن در سراسر کشور' },
  { id: 'c-import', name: 'واردات مستقیم', subtitle: 'بدون واسطه با قیمت مناسب' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-kitchen',
    title: 'چیدمان مدرن آشپزخانه و یخچال',
    subtitle: 'استندهای بامبو، باکس‌های شفاف و ارگانایزرهای کشو',
    categoryId: 'kitchen',
    image: cutleryTraySvg,
  },
  {
    id: 'spot-closet',
    title: 'نظم‌دهی کمد، حمام و میز آرایش',
    subtitle: 'باکس‌های پارچه‌ای، سبد زیر سینک و استندهای درب‌دار',
    categoryId: 'closet',
    image: closetBoxesImg,
  },
];
