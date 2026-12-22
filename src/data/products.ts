import type { CategoryId } from './categories';

import fridgeBinsImg from '../assets/images/product_fridge_bins_1797941606325.jpg';
import spiceRackImg from '../assets/images/product_spice_rack_1797941607024.jpg';
import vanityOrganizerImg from '../assets/images/product_vanity_organizer_1797941608796.jpg';
import closetBoxesImg from '../assets/images/product_closet_boxes_1797941608485.jpg';
import slidingRackImg from '../assets/images/product_sliding_rack_1797941609369.jpg';
import cutleryTraySvg from '../assets/images/product_cutlery_tray.svg';
import glassCanistersSvg from '../assets/images/product_glass_canisters.svg';
import cableBoxSvg from '../assets/images/product_cable_box.svg';
import dishRackSvg from '../assets/images/product_dish_rack.svg';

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
    id: 'nk-fridge-bins',
    title: 'ست نظم‌دهنده شفاف یخچال و فریزر دسته‌دار (مدل نمونه)',
    englishModel: 'ClearStack Fridge Set',
    brandName: 'NAZMKADEH Import',
    categoryId: 'kitchen',
    categoryLabel: 'آشپزخانه و یخچال',
    image: fridgeBinsImg,
    gallery: [fridgeBinsImg, glassCanistersSvg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'واردات مستقیم',
    bestSellerRank: 1,
    shortDescription:
      'باکس‌های شفاف قابل روی‌هم‌گذاری برای دسته‌بندی میوه، سبزیجات و بطری‌ها داخل یخچال و کابینت.',
    fullDescription:
      'این ست نمونه برای نمایش کاربردی نظم‌دهی فضای یخچال طراحی شده است. بدنه شفاف دسترسی و دید سریع به اقلام داخل هر باکس را آسان می‌کند و دستگیره‌های کناری، بیرون کشیدن آن را روی طبقات راحت می‌سازد. مشخصات و قیمت‌ها در این پیش‌نمایش نمونه هستند.',
    variants: [
      {
        id: 'fridge-set-6-clear',
        label: 'شفاف · ست ۶ عددی',
        colorName: 'شفاف کریستالی',
        colorHex: '#cbd5e1',
        optionGroupLabel: 'تعداد و ابعاد',
        optionValue: 'ست ۶ عددی (۳۰×۱۵×۹ سانتی‌متر)',
        price: 1290000,
        originalPrice: 1490000,
        stock: 14,
        image: fridgeBinsImg,
      },
      {
        id: 'fridge-set-4-clear',
        label: 'شفاف · ست ۴ عددی',
        colorName: 'شفاف کریستالی',
        colorHex: '#cbd5e1',
        optionGroupLabel: 'تعداد و ابعاد',
        optionValue: 'ست ۴ عددی (۲۵×۱۵×۹ سانتی‌متر)',
        price: 890000,
        stock: 8,
        image: fridgeBinsImg,
      },
      {
        id: 'fridge-set-8-smoked',
        label: 'دودی ملایم · ست ۸ عددی',
        colorName: 'دودی ملایم',
        colorHex: '#64748b',
        optionGroupLabel: 'تعداد و ابعاد',
        optionValue: 'ست ۸ عددی ترکیبی',
        price: 1680000,
        stock: 0,
        image: fridgeBinsImg,
      },
    ],
    specs: [
      { label: 'جنس بدنه', value: 'اکریلیک شفاف مقاوم (اطلاعات نمونه)' },
      { label: 'ابعاد هر باکس بزرگ', value: '۳۰ × ۱۵ × ۹ سانتی‌متر' },
      { label: 'قابلیت چیدمان', value: 'قابل روی‌هم‌گذاری با لبه مهارکننده' },
      { label: 'کاربرد پیشنهادی', value: 'یخچال، فریزر و طبقات کابینت خشک' },
      { label: 'روش شست‌وشو', value: 'شست‌وشوی دستی با آب ولرم و مایع ملایم' },
    ],
    faqs: [
      {
        question: 'آیا این باکس‌ها برای قرار دادن داخل کشو یا کابینت هم مناسب هستند؟',
        answer: 'بله، طراحی تخت و دستگیره کناری باعث می‌شود علاوه بر یخچال، در طبقات کابینت و نظم‌دهی حبوبات نیز کاربرد داشته باشند.',
      },
      {
        question: 'نحوه اندازه‌گیری یخچال پیش از خرید چیست؟',
        answer: 'توصیه می‌شود عمق و عرض مفید طبقه را با متر اندازه گرفته و با ابعاد تقریبی درج‌شده در جدول مشخصات مقایسه کنید.',
      },
    ],
  },
  {
    id: 'nk-spice-rack',
    title: 'استند ادویه گردان دوطبقه بامبو و فلز با شیشه‌ها',
    englishModel: 'Rotary Spice Rack 2-Tier',
    brandName: 'NAZMKADEH Import',
    categoryId: 'kitchen',
    categoryLabel: 'آشپزخانه و یخچال',
    image: spiceRackImg,
    gallery: [spiceRackImg, cutleryTraySvg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد ویژه',
    bestSellerRank: 2,
    shortDescription:
      'پایه گردان ۳۶۰ درجه با بدنه فلزی مات و صفحات بامبو برای دسترسی سریع به شیشه‌های ادویه روی کانتر.',
    fullDescription:
      'استند ادویه دوطبقه با چرخش روان، فضای اشغال‌شده روی میز آشپزخانه را به حداقل می‌رساند و به کمک گارد محافظ اطراف هر طبقه، از افتادن شیشه‌ها هنگام چرخاندن جلوگیری می‌کند. اطلاعات موجود در این صفحه صرفاً نمونه نمایشی است.',
    variants: [
      {
        id: 'spice-16-black',
        label: 'مشکی مات و بامبو · ۱۶ عددی',
        colorName: 'مشکی مات و بامبو',
        colorHex: '#232220',
        optionGroupLabel: 'ظرفیت شیشه‌ها',
        optionValue: 'دوطبقه ۱۶ عددی (ارتفاع ۳۲ سانتی‌متر)',
        price: 1750000,
        originalPrice: 1980000,
        stock: 9,
        image: spiceRackImg,
      },
      {
        id: 'spice-12-gold',
        label: 'شامپاینی و بامبو · ۱۲ عددی',
        colorName: 'شامپاینی و بامبو',
        colorHex: '#c29a57',
        optionGroupLabel: 'ظرفیت شیشه‌ها',
        optionValue: 'دوطبقه ۱۲ عددی (ارتفاع ۲۸ سانتی‌متر)',
        price: 1480000,
        stock: 5,
        image: spiceRackImg,
      },
    ],
    specs: [
      { label: 'جنس سازه', value: 'فلز با پوشش رنگ کوره و چوب بامبو طبیعی' },
      { label: 'مکانیزم', value: 'کفی گردان ۳۶۰ درجه با حرکت نرم' },
      { label: 'تعداد شیشه‌ها', value: '۱۲ یا ۱۶ عدد شیشه با درب بامبو' },
      { label: 'ابعاد تقریبی', value: 'قطر ۲۴ × ارتفاع ۳۲ سانتی‌متر' },
    ],
    faqs: [
      {
        question: 'آیا شیشه‌ها دارای درپوش نمک‌پاش هستند؟',
        answer: 'در مدل نمایشی، درب بامبو همراه با واشر آب‌بندی جهت نگهداری عطر ادویه‌ها در نظر گرفته شده است.',
      },
    ],
  },
  {
    id: 'nk-sliding-rack',
    title: 'قفسه کشویی دوطبقه زیر سینک و کابینت',
    englishModel: 'PullOut Sink Rack',
    brandName: 'NAZMKADEH Import',
    categoryId: 'cabinet',
    categoryLabel: 'کابینت و زیر سینک',
    image: slidingRackImg,
    gallery: [slidingRackImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'سبدهای کشویی فلزی مقاوم در برابر رطوبت با دسته چوبی برای مرتب‌سازی شوینده‌ها زیر سینک یا داخل حمام.',
    fullDescription:
      'با استفاده از فضای عمودی زیر سینک و درون کابینت‌های عمیق، بطری‌های شوینده و لوازم نظافت را در دو طبقه کشویی مجزا قرار دهید. سبد پایینی برای اقلام بلندتر و سبد بالایی برای وسایل پرکاربردتر مناسب است.',
    variants: [
      {
        id: 'rack-charcoal-ivory',
        label: 'ذغالی و شیری · عرض ۲۴ سانتی‌متر',
        colorName: 'ذغالی و شیری',
        colorHex: '#2e2d2a',
        optionGroupLabel: 'عرض قفسه',
        optionValue: 'عرض ۲۴ × عمق ۳۸ سانتی‌متر',
        price: 1380000,
        originalPrice: 1620000,
        stock: 11,
        image: slidingRackImg,
      },
      {
        id: 'rack-ivory-wide',
        label: 'سفید شیری · عرض ۳۰ سانتی‌متر',
        colorName: 'سفید شیری',
        colorHex: '#e5dfd3',
        optionGroupLabel: 'عرض قفسه',
        optionValue: 'عرض ۳۰ × عمق ۳۸ سانتی‌متر',
        price: 1590000,
        stock: 6,
        image: slidingRackImg,
      },
    ],
    specs: [
      { label: 'ساختار', value: 'اسکلت فلزی مشبک مقاوم و دسته چوبی' },
      { label: 'ابعاد تقریبی', value: '۳۸ × ۲۴ × ۳۵ سانتی‌متر (مدل استاندارد)' },
      { label: 'طراحی طبقات', value: 'هر دو سبد دارای حرکت کشویی مستقل' },
      { label: 'مناسب برای', value: 'کابینت زیر سینک، کنسول حمام و انباری' },
    ],
    faqs: [
      {
        question: 'آیا نیاز به سوراخ‌کاری یا نصب پیچ در کابینت دارد؟',
        answer: 'خیر، این مدل به‌صورت ایستاده روی کف کابینت قرار می‌گیرد و تنها مونتاژ اولیه فریم دارد.',
      },
    ],
  },
  {
    id: 'nk-vanity-organizer',
    title: 'ارگانایزر آرایشی سه‌طبقه درب‌دار ضدگردوغبار',
    englishModel: 'Ribbed Vanity Caddy',
    brandName: 'NAZMKADEH Import',
    categoryId: 'vanity',
    categoryLabel: 'آرایشی و میز تحریر',
    image: vanityOrganizerImg,
    gallery: [vanityOrganizerImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'محبوب جهیزیه',
    bestSellerRank: 4,
    shortDescription:
      'استند شفاف شیاردار با قاب فلزی طلایی مات و درپوش لولایی برای محافظت از لوازم مراقبت پوستی.',
    fullDescription:
      'بخش بالایی این نظم‌دهنده با درب شفاف لولایی مانع نشستن گردوغبار روی عطرها و محصولات روتین پوستی می‌شود و دو طبقه زیرین دسترسی فوری به کرم‌ها و برس‌ها را فراهم می‌کنند.',
    variants: [
      {
        id: 'vanity-champagne',
        label: 'طلایی شامپاینی · سه‌طبقه',
        colorName: 'طلایی شامپاینی',
        colorHex: '#c5a56f',
        optionGroupLabel: 'نوع چیدمان',
        optionValue: 'سه‌طبقه درب‌دار (عرض ۲۹ سانتی‌متر)',
        price: 1520000,
        originalPrice: 1790000,
        stock: 7,
        image: vanityOrganizerImg,
      },
      {
        id: 'vanity-matte-cream',
        label: 'کرم استخوانی · سه‌طبقه',
        colorName: 'کرم استخوانی',
        colorHex: '#d8d0c0',
        optionGroupLabel: 'نوع چیدمان',
        optionValue: 'سه‌طبقه درب‌دار (عرض ۲۹ سانتی‌متر)',
        price: 1460000,
        stock: 10,
        image: vanityOrganizerImg,
      },
    ],
    specs: [
      { label: 'جنس', value: 'اکریلیک شیاردار شفاف و فریم فلزی آبکاری مات' },
      { label: 'ابعاد تقریبی', value: '۲۹ × ۱۸ × ۳۷ سانتی‌متر' },
      { label: 'ویژگی محافظتی', value: 'بخش بالایی درب‌دار و ضدگردوغبار' },
      { label: 'کاربرد', value: 'میز آرایش، سرویس بهداشتی یا قفسه روتین پوستی' },
    ],
    faqs: [
      {
        question: 'آیا بطری‌های بلند تونر و میسلار واتر داخل بخش بالایی جا می‌شوند؟',
        answer: 'ارتفاع مفید بخش درب‌دار برای اغلب بطری‌های استاندارد تا حدود ۲۰ سانتی‌متر طراحی شده است.',
      },
    ],
  },
  {
    id: 'nk-closet-boxes',
    title: 'ست باکس نظم‌دهنده کمد و لباس تاشو کتان با فریم فلزی',
    englishModel: 'LinenFrame Closet Box',
    brandName: 'NAZMKADEH Import',
    categoryId: 'closet',
    categoryLabel: 'کمد و نظم لباس',
    image: closetBoxesImg,
    gallery: [closetBoxesImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'باکس‌های ایستای پارچه کتان با اسکلت فلزی داخلی و دستگیره مقاوم برای چیدمان مرتب کمد لباس و ملحفه.',
    fullDescription:
      'به کمک فریم فلزی مستحکم داخل هر باکس، می‌توانید آن‌ها را حتی زمانی که پر هستند روی هم قرار دهید و هنگام عدم نیاز کاملاً تا کنید. مناسب برای نظم‌دهی لباس فصلی، حوله و جهیزیه.',
    variants: [
      {
        id: 'closet-beige-l',
        label: 'بژ طبیعی · سایز بزرگ (ست ۲ عددی)',
        colorName: 'بژ طبیعی',
        colorHex: '#b9a992',
        optionGroupLabel: 'ظرفیت و سایز',
        optionValue: 'سایز بزرگ ۵۰×۴۰×۲۸ سانتی‌متر',
        price: 1180000,
        originalPrice: 1380000,
        stock: 15,
        image: closetBoxesImg,
      },
      {
        id: 'closet-ivory-m',
        label: 'شیری روشن · سایز متوسط (ست ۲ عددی)',
        colorName: 'شیری روشن',
        colorHex: '#e6e0d4',
        optionGroupLabel: 'ظرفیت و سایز',
        optionValue: 'سایز متوسط ۴۰×۳۰×۲۲ سانتی‌متر',
        price: 940000,
        stock: 9,
        image: closetBoxesImg,
      },
    ],
    specs: [
      { label: 'جنس روکش', value: 'پارچه کتان بافت‌دار قابل دستمال‌کشی' },
      { label: 'اسکلت داخلی', value: 'فریم فلزی تاشو جهت حفظ فرم جعبه' },
      { label: 'دستگیره', value: 'بند دوخته‌شده مقاوم در بخش جلویی' },
      { label: 'تعداد در پک', value: 'ست ۲ عددی هم‌اندازه' },
    ],
    faqs: [
      {
        question: 'آیا باکس‌ها هنگام روی‌هم‌چینی تغییر شکل می‌دهند؟',
        answer: 'وجود فریم فلزی داخلی کمک می‌کند وزن باکس بالایی به‌صورت متعادل منتقل شود و لباس‌ها چروک نشوند.',
      },
    ],
  },
  {
    id: 'nk-cutlery-tray',
    title: 'ارگانایزر کشویی قاشق و چنگال بامبو قابل تنظیم',
    englishModel: 'Expandable Bamboo Tray',
    brandName: 'NAZMKADEH Import',
    categoryId: 'kitchen',
    categoryLabel: 'آشپزخانه و یخچال',
    image: cutleryTraySvg,
    gallery: [cutleryTraySvg, spiceRackImg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'تقسیم‌کننده کشوی آشپزخانه با باله‌های کناری ریلی که متناسب با عرض کشو باز و بسته می‌شود.',
    fullDescription:
      'دیگر نگران اندازه نبودن جا‌قاشقی با کشوی آشپزخانه نباشید. بخش‌های کناری این سینی بامبو به‌راحتی گسترش پیدا می‌کنند و تا ۷ محفظه مجزا برای قاشق، چنگال و ابزار آشپزی می‌سازند.',
    variants: [
      {
        id: 'tray-bamboo-std',
        label: 'بامبو طبیعی · عرض ۳۳ تا ۵۰ سانتی‌متر',
        colorName: 'بامبو طبیعی',
        colorHex: '#c9a26b',
        optionGroupLabel: 'بازه تنظیم عرض',
        optionValue: 'عرض متغیر ۳۳ تا ۵۰ سانتی‌متر',
        price: 890000,
        originalPrice: 1050000,
        stock: 13,
        image: cutleryTraySvg,
      },
      {
        id: 'tray-bamboo-wide',
        label: 'بامبو طبیعی · عرض ۴۰ تا ۶۰ سانتی‌متر',
        colorName: 'بامبو طبیعی',
        colorHex: '#b48b4e',
        optionGroupLabel: 'بازه تنظیم عرض',
        optionValue: 'عرض متغیر ۴۰ تا ۶۰ سانتی‌متر',
        price: 1120000,
        stock: 4,
        image: cutleryTraySvg,
      },
    ],
    specs: [
      { label: 'متریال', value: 'بامبو و سینی داخلی مات قابل نظافت' },
      { label: 'عمق استاندارد', value: '۴۳ سانتی‌متر' },
      { label: 'ارتفاع', value: '۵ سانتی‌متر' },
      { label: 'تعداد محفظه‌ها', value: '۵ تا ۷ خانه متغیر' },
    ],
    faqs: [],
  },
  {
    id: 'nk-glass-canisters',
    title: 'ست ۳ عددی ظروف نگهداری حبوبات شیشه‌ای درب بامبو',
    englishModel: 'Airtight Glass Jars Trio',
    brandName: 'NAZMKADEH Import',
    categoryId: 'kitchen',
    categoryLabel: 'آشپزخانه و یخچال',
    image: glassCanistersSvg,
    gallery: [glassCanistersSvg],
    hasVariants: false,
    isSpecialOffer: true,
    bestSellerRank: 7,
    shortDescription:
      'ظروف شیشه‌ای شفاف با درب چوب بامبو و واشر سیلیکونی برای نگهداری برنج، ماکارونی، چای و آجیل.',
    fullDescription:
      'چیدمان یکدست روی قفسه و داخل کابینت با شیشه‌های شفاف و درب‌های بامبو هم به حفظ طراوت مواد غذایی کمک می‌کند و هم ظاهر آشپزخانه را مرتب و هماهنگ می‌سازد.',
    variants: [
      {
        id: 'jars-trio-std',
        label: 'شفاف و درب بامبو (ست ۳ سایز)',
        colorName: 'شفاف و بامبو',
        colorHex: '#c9a26b',
        optionGroupLabel: 'حجم ظروف',
        optionValue: '۱۸۰۰ + ۱۲۰۰ + ۸۰۰ میلی‌لیتر',
        price: 760000,
        originalPrice: 890000,
        stock: 18,
        image: glassCanistersSvg,
      },
    ],
    specs: [
      { label: 'جنس بدنه', value: 'شیشه شفاف ضخیم (معلومات نمونه)' },
      { label: 'نوع درب', value: 'بامبو طبیعی با حلقه سیلیکونی آب‌بند' },
      { label: 'اقلام پک', value: 'سه ظرف در سه ارتفاع متفاوت' },
    ],
    faqs: [],
  },
  {
    id: 'nk-cable-box',
    title: 'باکس نظم‌دهنده سیم و سه‌راهی برق درب بامبو',
    englishModel: 'Minimal Cable Tidy Box',
    brandName: 'NAZMKADEH Import',
    categoryId: 'practical',
    categoryLabel: 'خلاقانه و روزمره',
    image: cableBoxSvg,
    gallery: [cableBoxSvg],
    hasVariants: false,
    bestSellerRank: 8,
    shortDescription:
      'جعبه مات برای پنهان‌کردن سه‌راهی و شارژرها کنار میز کار یا تلویزیون با شیار عبور کابل.',
    fullDescription:
      'یک راه‌حل ساده و مینیمال برای حذف شلوغی سیم‌ها در کف اتاق و روی میز. شیار بالای درب بامبو فضای منظمی برای خروج کابل‌های شارژ موبایل فراهم می‌کند.',
    variants: [
      {
        id: 'cable-box-obsidian',
        label: 'مشکی مات با درب بامبو',
        colorName: 'مشکی مات',
        colorHex: '#1e1d1b',
        optionGroupLabel: 'ابعاد',
        optionValue: '۳۲ × ۱۳.۵ × ۱۳ سانتی‌متر',
        price: 540000,
        stock: 22,
        image: cableBoxSvg,
      },
    ],
    specs: [
      { label: 'جنس بدنه', value: 'پلیمر مات مقاوم در برابر حرارت متعارف' },
      { label: 'طراحی درب', value: 'درب بامبو با شیار خروج کابل شارژ' },
      { label: 'کاربرد', value: 'میز کار، کنار تخت و پشت میز تلویزیون' },
    ],
    faqs: [],
  },
  {
    id: 'nk-dish-rack',
    title: 'آبچکان رومیزی فلزی با سینی تخلیه آب و جا‌قاشقی',
    englishModel: 'Compact Drain Dish Rack',
    brandName: 'NAZMKADEH Import',
    categoryId: 'cabinet',
    categoryLabel: 'کابینت و زیر سینک',
    image: dishRackSvg,
    gallery: [dishRackSvg],
    hasVariants: false,
    bestSellerRank: 9,
    shortDescription:
      'آبچکان جمع‌وجور کنار سینک با ناودان هدایت آب به داخل سینک و دستگیره‌های چوبی.',
    fullDescription:
      'مناسب آشپزخانه‌های مدرن و کم‌جا؛ طراحی سینی شیب‌دار مانع تجمع آب زیر ظرف‌ها می‌شود و جا‌قاشقی کناری به‌صورت مجزا قابل جابه‌جایی و شست‌وشو است.',
    variants: [
      {
        id: 'dish-rack-matte-black',
        label: 'مشکی مات و دسته چوبی',
        colorName: 'مشکی مات',
        colorHex: '#2d2c29',
        optionGroupLabel: 'ابعاد',
        optionValue: '۴۲ × ۳۰ × ۱۴ سانتی‌متر',
        price: 1150000,
        originalPrice: 1320000,
        stock: 10,
        image: dishRackSvg,
      },
    ],
    specs: [
      { label: 'جنس بدنه', value: 'فلز با پوشش ضدزنگ رنگ مات' },
      { label: 'سینی کف', value: 'شیب‌دار با خروجی تخلیه مستقیم آب' },
      { label: 'لوازم جانبی', value: 'جا‌قاشقی آویز قابل جدا شدن' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
