import type { CategoryId } from './categories';

import fridgeBinsImg from '../assets/images/product_fridge_bins_1797941606325.jpg';
import spiceRackImg from '../assets/images/product_spice_rack_1797941607024.jpg';
import vanityOrganizerImg from '../assets/images/product_vanity_organizer_1797941608796.jpg';
import closetBoxesImg from '../assets/images/product_closet_boxes_1797941608485.jpg';
import slidingRackImg from '../assets/images/product_sliding_rack_1797941609369.jpg';
import cutleryTraySvg from '../assets/images/product_cutlery_tray.svg';
import cableBoxSvg from '../assets/images/product_cable_box.svg';
import glassCanistersSvg from '../assets/images/product_glass_canisters.svg';

export type StoryIconKey =
  | 'kitchen'
  | 'sparkles'
  | 'box'
  | 'layers'
  | 'video'
  | 'truck'
  | 'wallet'
  | 'cable';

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
  coverImage?: string;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-fridge',
    title: 'نظم یخچال',
    icon: 'kitchen',
    coverImage: fridgeBinsImg,
    badge: 'جدید',
    slides: [
      {
        id: 'st-1-1',
        headline: 'یخچالی مرتب در کمتر از ۵ دقیقه',
        caption: 'با ست باکس‌های شفاف دسته‌دار، میوه و سبزیجات را بدون به‌هم‌ریختگی جداگانه بچینید.',
        accentLabel: 'ویدئوی کاربردی (نمونه)',
        targetProductId: 'nk-fridge-bins',
        gradientClass: 'from-[#141417] via-[#221d15] to-[#141417]',
      },
      {
        id: 'st-1-2',
        headline: 'انتخاب ست ۴ یا ۶ عددی',
        caption: 'امکان مشاهده ابعاد، رنگ و تعداد موجودی هر مدل داخل صفحه محصول.',
        accentLabel: 'راهنمای انتخاب',
        targetProductId: 'nk-fridge-bins',
        gradientClass: 'from-[#181612] via-[#2e2517] to-[#141417]',
      },
    ],
  },
  {
    id: 'story-spice',
    title: 'استند ادویه',
    icon: 'sparkles',
    coverImage: spiceRackImg,
    badge: 'ویژه',
    slides: [
      {
        id: 'st-2-1',
        headline: 'چرخش ۳۶۰ درجه روی کانتر',
        caption: 'دسترسی آسان به ۱۲ یا ۱۶ ادویه پرمصرف با بدنه فلزی مات و صفحات طبیعی بامبو.',
        accentLabel: 'پرفروش آشپزخانه',
        targetProductId: 'nk-spice-rack',
        gradientClass: 'from-[#141417] via-[#2a2216] to-[#141417]',
      },
    ],
  },
  {
    id: 'story-sink',
    title: 'زیر سینک',
    icon: 'layers',
    coverImage: slidingRackImg,
    slides: [
      {
        id: 'st-3-1',
        headline: 'پایان شلوغی زیر سینک',
        caption: 'قفسه کشویی دوطبقه برای استفاده حداکثری از ارتفاع کابینت و دسترسی سریع به شوینده‌ها.',
        accentLabel: 'ایده چیدمان',
        targetProductId: 'nk-sliding-rack',
        gradientClass: 'from-[#141417] via-[#1f2622] to-[#141417]',
      },
    ],
  },
  {
    id: 'story-vanity',
    title: 'میز آرایش',
    icon: 'sparkles',
    coverImage: vanityOrganizerImg,
    badge: 'جهیزیه',
    slides: [
      {
        id: 'st-4-1',
        headline: 'مراقبت پوستی بدون گردوغبار',
        caption: 'ارگانایزر شفاف شیاردار با قاب طلایی مات و درب لولایی در طبقه فوقانی.',
        accentLabel: 'منتخب جهیزیه',
        targetProductId: 'nk-vanity-organizer',
        gradientClass: 'from-[#161513] via-[#312618] to-[#141417]',
      },
    ],
  },
  {
    id: 'story-closet',
    title: 'نظم کمد',
    icon: 'box',
    coverImage: closetBoxesImg,
    slides: [
      {
        id: 'st-5-1',
        headline: 'باکس تاشو کتان با فریم فلزی',
        caption: 'قابل روی‌هم‌گذاری بدون تغییر فرم، مناسب نگهداری لباس‌های فصلی و حوله‌ها.',
        accentLabel: 'چیدمان کمد',
        targetProductId: 'nk-closet-boxes',
        gradientClass: 'from-[#171512] via-[#2c251c] to-[#141417]',
      },
    ],
  },
  {
    id: 'story-drawer',
    title: 'ارگانایزر کشو',
    icon: 'video',
    coverImage: cutleryTraySvg,
    slides: [
      {
        id: 'st-6-1',
        headline: 'تنظیم عرض متناسب با کشوی شما',
        caption: 'باله‌های کناری ریلی این جاقاشقی بامبو از ۳۳ تا ۶۰ سانتی‌متر باز می‌شوند.',
        accentLabel: 'کاربرد عملی',
        targetProductId: 'nk-cutlery-tray',
        gradientClass: 'from-[#141417] via-[#2d2316] to-[#141417]',
      },
    ],
  },
  {
    id: 'story-jars',
    title: 'ظروف حبوبات',
    icon: 'truck',
    coverImage: glassCanistersSvg,
    slides: [
      {
        id: 'st-7-1',
        headline: 'یکدستی قفسه با درب بامبو',
        caption: 'ست ۳ عددی ظروف شیشه‌ای با واشر آب‌بند و ارسال امن به سراسر ایران.',
        accentLabel: 'ارسال سراسری',
        targetProductId: 'nk-glass-canisters',
        gradientClass: 'from-[#141417] via-[#262119] to-[#141417]',
      },
    ],
  },
  {
    id: 'story-cod',
    title: 'پرداخت درب منزل',
    icon: 'wallet',
    coverImage: cableBoxSvg,
    slides: [
      {
        id: 'st-8-1',
        headline: 'خرید مطمئن با پرداخت در محل',
        caption: 'عرضه مستقیم محصولات وارداتی از چین با امکان تسویه هنگام تحویل سفارش (جزئیات نمونه).',
        accentLabel: 'مزیت نظم‌کده',
        targetProductId: 'nk-cable-box',
        gradientClass: 'from-[#141417] via-[#1c2420] to-[#141417]',
      },
    ],
  },
];
