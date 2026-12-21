export type Metal = [string, string, string]; // روشن، میانی، تیره

export const brand = "AURUM";

export const navLinks = [
  { label: "خانه", href: "/#top" },
  { label: "محصولات", href: "/products" },
  { label: "نسخه محدود", href: "/#featured" },
  { label: "داستان ما", href: "/#story" },
  { label: "تماس", href: "/contact" },
];

export const hero = {
  eyebrow: "کالکشن جدید ۲۰۲۷",
  lines: ["ظرافت", "بی‌زمان"],
  lead: "ساعت‌های مکانیکی و اتوماتیک با طراحی ماندگار؛ منتخب، اصل و با گارانتی معتبر.",
  primary: { label: "مشاهده پرفروش‌ها", href: "/#bestsellers" },
  secondary: { label: "داستان برند", href: "/#story" },
  storyEyebrow: "جزئیات ساخت",
  storyTitle: ["ساخته‌شده", "برای"],
  storyAccent: "ماندن",
  specs: [
    ["۴۰ میلی‌متر", "کیس استیل با پوشش رزگلد"],
    ["۲۱ جواهر", "موومنت اتوماتیک"],
    ["۱۰۰ متر", "مقاوم در برابر آب"],
  ],
};

export const trust = [
  ["۱۰۰٪", "اصالت تضمین‌شده"],
  ["۵ سال", "گارانتی معتبر"],
  ["رایگان", "ارسال به سراسر ایران"],
  ["۷ روز", "ضمانت بازگشت"],
];

const ROSE: Metal = ["#f6dcc6", "#cf977a", "#7a4a38"];
const CHAMP: Metal = ["#f3e6bf", "#c9a96e", "#7a6232"];
const STEEL: Metal = ["#f2f2f2", "#aeb4bd", "#5d636e"];

export type Category = "men" | "women";

export type Product = {
  id: string; name: string; tag: string; category: Category; price: number; desc: string; rating?: string; sold?: string;
  badge?: string; dial: string; metal: Metal;
  gallery?: string[]; // عکس‌های واقعی اضافه (مثلاً ["/products/noir-1.webp"])
  image?: string; // مسیر عکس داخل public/ (مثلاً "/products/noir.webp")؛ اگه خالی باشه ساعت SVG نشون داده می‌شه
};

export const bestsellers = {
  eyebrow: "پرفروش‌ترین‌ها",
  title: "انتخاب مشتریان ما",
  all: "مشاهده همه",
  add: "افزودن به سبد",
  currency: "تومان",
  products: [
    { id: "noir", category: "men", name: "Noir Classique", tag: "اتوماتیک · رزگلد", price: 86400000, rating: "۴٫۹", sold: "۳۴۰ فروش", badge: "پرفروش", dial: "#0d0d0e", metal: ROSE,
      desc: "صفحهٔ مشکی با پرداخت سان‌برست، کیس رزگلد و موومنت اتوماتیک ۲۱ جواهر. ساعتی که هم با کت‌وشلوار می‌نشیند و هم با پیراهن ساده." },
    { id: "verde", category: "men", name: "Verde Atelier", tag: "اتوماتیک · شامپاین", price: 118900000, rating: "۴٫۸", sold: "۲۱۰ فروش", badge: "جدید", dial: "#16302a", metal: CHAMP,
      desc: "صفحهٔ سبز جنگلی که زیر نور روز عمق پیدا می‌کند، با کیس شامپاین و شیشهٔ یاقوت کبود ضدخش." },
    { id: "bleu", category: "men", name: "Bleu Minuit", tag: "اتوماتیک · استیل", price: 154000000, rating: "۴٫۹", sold: "۱۸۰ فروش", dial: "#1b2540", metal: STEEL,
      desc: "آبی نیمه‌شب و استیل ضدزنگ؛ طراحی اسپرت-شیک با مقاومت ۱۰۰ متری در برابر آب." },
    { id: "ivoire", category: "women", name: "Ivoire Doré", tag: "مکانیکی · شامپاین", price: 192500000, rating: "۴٫۷", sold: "۱۴۰ فروش", dial: "#2b241b", metal: CHAMP,
      desc: "موومنت مکانیکی کوک‌دستی با صفحهٔ عاجی-قهوه‌ای؛ انتخاب کلکسیونرها و دوستداران سنت ساعت‌سازی." },
  ] as Product[],
};

export type Strap = { id: string; name: string; kind: "leather" | "metal" | "fabric"; color: string; accent?: string; swatch: string; delta: number };

export const straps: Strap[] = [
  { id: "black", name: "چرم مشکی", kind: "leather", color: "#1a1411", swatch: "#1a1411", delta: 0 },
  { id: "cognac", name: "چرم کنیاکی", kind: "leather", color: "#6b3a21", swatch: "#6b3a21", delta: 0 },
  { id: "forest", name: "چرم سبز جنگلی", kind: "leather", color: "#1f3a2d", swatch: "#1f3a2d", delta: 2000000 },
  { id: "nato", name: "پارچه‌ای ناتو", kind: "fabric", color: "#243049", accent: "#c9a96e", swatch: "repeating-linear-gradient(90deg,#243049 0 7px,#c9a96e 7px 10px)", delta: 0 },
  { id: "bracelet", name: "دستبند فلزی", kind: "metal", color: "#aeb4bd", swatch: "linear-gradient(135deg,#f6dcc6,#cf977a 55%,#7a4a38)", delta: 14000000 },
];
export const getStrap = (id: string) => straps.find((s) => s.id === id) ?? straps[0];
const GOLD: Metal = ["#f8e7b4", "#d4af37", "#8a6d1d"];
const GUN: Metal = ["#d0d3d8", "#6b7079", "#2f333b"];

// نمونه: اسم، قیمت، دسته و توضیح را آزادانه عوض کنید. عکس‌ها از اسلات‌های `lib/media.ts` (پنل ادمین) پر می‌شوند.
const EXTRA: Product[] = [
  { id: "acier", category: "men", name: "Acier Sport", tag: "اتوماتیک · استیل", price: 96500000, dial: "#141a22", metal: STEEL,
    desc: "ساعت اسپرت با کیس استیل ضدزنگ و مقاومت ۱۰۰ متری؛ هم برای هر روز، هم برای آخر هفته." },
  { id: "onyx", category: "men", name: "Onyx Chrono", tag: "کرونوگراف · مشکی", price: 132000000, dial: "#0a0a0b", metal: GUN,
    desc: "کرونوگراف مشکی با صفحهٔ مات و کیس خاکستری تیره؛ ظاهری جدی و ورزشی." },
  { id: "marine", category: "men", name: "Marine Régate", tag: "اتوماتیک · آبی", price: 108000000, dial: "#12304f", metal: STEEL,
    desc: "الهام‌گرفته از ساعت‌های قایقرانی؛ صفحهٔ آبی عمیق و خوانایی عالی." },
  { id: "titane", category: "men", name: "Titane Pilote", tag: "اتوماتیک · تیتانیوم", price: 176000000, badge: "جدید", dial: "#1d1f22", metal: GUN,
    desc: "کیس سبک تیتانیوم و صفحهٔ شب‌خوان؛ ساعتی سبک برای مچ‌های همیشه در حرکت." },
  { id: "havane", category: "men", name: "Havane Héritage", tag: "مکانیکی · قهوه‌ای", price: 142000000, dial: "#3a2616", metal: CHAMP,
    desc: "صفحهٔ قهوه‌ای گرم با کیس شامپاین و موومنت مکانیکی؛ حس کلاسیک قدیمی." },
  { id: "rose", category: "women", name: "Rose Éclat", tag: "اتوماتیک · رزگلد", price: 74500000, dial: "#3a2428", metal: ROSE,
    desc: "ظریف و گرم با کیس رزگلد و صفحهٔ شرابی؛ مناسب مهمانی و هر روز." },
  { id: "perle", category: "women", name: "Perle Lumière", tag: "کوارتز · شامپاین", price: 52000000, dial: "#2c2a28", metal: CHAMP,
    desc: "ساعت سبک و ساده با کیس شامپاین؛ انتخاب اول برای هدیه." },
  { id: "aurore", category: "women", name: "Aurore Mini", tag: "اتوماتیک · رزگلد", price: 68000000, badge: "جدید", dial: "#2d2230", metal: ROSE,
    desc: "سایز کوچک‌تر برای مچ‌های باریک، با موومنت اتوماتیک و کیس رزگلد." },
  { id: "opale", category: "women", name: "Opale Soirée", tag: "اتوماتیک · استیل", price: 84000000, dial: "#1b2a33", metal: STEEL,
    desc: "کیس استیل براق و صفحهٔ آبی-سبز؛ ظریف و کمی متفاوت." },
  { id: "celeste", category: "women", name: "Céleste Argent", tag: "کوارتز · نقره‌ای", price: 58500000, dial: "#202a40", metal: STEEL,
    desc: "ساعت کوارتز با صفحهٔ آبی شب و کیس نقره‌ای؛ سبک و دقیق." },
  { id: "camelia", category: "women", name: "Camélia Doré", tag: "اتوماتیک · طلایی", price: 128000000, dial: "#2a2418", metal: GOLD,
    desc: "کیس طلایی و صفحهٔ تیرهٔ گرم؛ ساعتی برای مناسبت‌های خاص." },
  { id: "soie", category: "women", name: "Soie Rosée", tag: "اتوماتیک · رزگلد", price: 91000000, dial: "#33242b", metal: ROSE,
    desc: "درخشش نرم رزگلد روی صفحهٔ بادمجانی؛ نرم و لوکس." },
];

// همهٔ محصولات فروشگاه (صفحهٔ /products). بخش «پرفروش‌ها»ی خانه فقط ۴ محصول اول است.
// عکس‌های موقت (بریده از پوستر طرح)؛ با عکس واقعی محصول جایگزین شوند.
for (const p of bestsellers.products as Product[])
  if (["noir", "verde", "bleu", "ivoire"].includes(p.id)) p.image = `/images/${p.id}.jpg`;

const productPhoto = "/images/aurum-watch-hero.png";
// تصویر عکاسی‌شدهٔ فعلی به‌عنوان تصویر جایگزین تا زمان بارگذاری عکس اختصاصی هر SKU.
export const catalog: Product[] = [...bestsellers.products, ...EXTRA].map((product) => ({
  ...product,
  image: product.image || productPhoto,
  gallery: product.gallery?.length ? product.gallery : [productPhoto, productPhoto, productPhoto],
}));

export const catalogText = {
  eyebrow: "فروشگاه", title: "همهٔ ساعت‌ها",
  lead: "از کلاسیک تا اسپرت؛ مجموعه‌ای منتخب برای آقایان و بانوان.",
  all: "همه", men: "مردانه", women: "زنانه", add: "افزودن به سبد", currency: "تومان",
};

export const getProduct = (id: string) => catalog.find((p) => p.id === id);

export const productPage = {
  photosTitle: "از نزدیک", othersTitle: "ساعت‌های دیگر",
  home: "خانه", list: "پرفروش‌ها", strap: "بند", chooseStrap: "انتخاب بند",
  free: "بدون هزینهٔ اضافه", add: "افزودن به سبد", currency: "تومان",
  trust: [["۵ سال", "گارانتی معتبر"], ["رایگان", "ارسال سراسری"], ["۷ روز", "ضمانت بازگشت"]],
  specsTitle: "مشخصات",
  specs: [
    ["قطر کیس", "۴۰ میلی‌متر"], ["موومنت", "اتوماتیک ۲۱ جواهر"], ["ذخیرهٔ انرژی", "۴۲ ساعت"],
    ["ضدآب", "۱۰۰ متر"], ["شیشه", "یاقوت کبود ضدخش"], ["گارانتی", "۵ سال"],
  ],
  views: ["نمای کامل", "صفحه", "تاج", "روی مچ"],
};

export const cartText = {
  title: "سبد خرید", close: "بستن", empty: "سبد خرید شما خالی است", browse: "مشاهده پرفروش‌ها",
  subtotal: "جمع کل", shipping: "ارسال", free: "رایگان", checkout: "ادامه و پرداخت",
  note: "گارانتی ۵ ساله و ضمانت بازگشت ۷ روزه", remove: "حذف", currency: "تومان",
};

export const story = {
  eyebrow: "داستان برند",
  title: ["هر ثانیه،", "یک داستان"],
  lead: "AURUM با یک باور شروع شد: ساعت خوب فقط زمان را نشان نمی‌دهد، آن را ارزشمند می‌کند.",
  chapters: [
    ["۰۱", "طراحی بی‌زمان", "خطوط ساده، فلز گرم و صفحه‌هایی که ده سال بعد هم قدیمی نمی‌شوند."],
    ["۰۲", "موومنت دقیق", "هر ساعت پیش از ارسال ۷۲ ساعت تست می‌شود تا دقتش را ثابت کند."],
    ["۰۳", "تعهد همیشگی", "اصالت، گارانتی ۵ ساله و پشتیبانی واقعی؛ حتی بعد از خرید."],
  ],
  stats: [
    { value: 1400, suffix: "+", label: "ساعت تحویل‌شده" },
    { value: 12, suffix: "", label: "سال تجربه" },
    { value: 98, suffix: "٪", label: "رضایت مشتریان" },
  ],
};

export const featured = {
  eyebrow: "نسخه محدود",
  badge: "فقط ۲۰۰ عدد در جهان",
  name: ["Noir", "Édition"],
  tagline: "ساعتی که فقط ۲۰۰ نفر صاحبش می‌شوند",
  text: "موومنت اسکلتی دست‌ساز، کیس رزگلد ۱۸ عیار و شماره‌گذاری اختصاصی روی هر قطعه. پیش‌فروش تا تکمیل ظرفیت ادامه دارد.",
  image: undefined as string | undefined, // مثلاً "/featured/edition.webp"
  specs: [
    ["۱۸ عیار", "کیس رزگلد"],
    ["اسکلتی", "موومنت دست‌ساز"],
    ["۲۰۰ عدد", "شماره‌گذاری‌شده"],
  ],
  deadline: "2027-01-15T23:59:59+03:30",
  countdownLabel: "تا پایان پیش‌فروش",
  units: ["روز", "ساعت", "دقیقه", "ثانیه"],
  priceLabel: "قیمت پیش‌فروش",
  price: "۳۸۴٬۰۰۰٬۰۰۰",
  currency: "تومان",
  left: "۷۳ عدد باقی مانده",
  leftRatio: 0.365, // سهم باقی‌مانده از ۲۰۰
  primary: { label: "رزرو نسخه من", href: "#" },
  secondary: { label: "مشاهده جزئیات", href: "/#story" },
};

export type Testimonial = { quote: string; name: string; meta: string; product: string; rating: number; photo?: string };

export const testimonials = {
  eyebrow: "نظر مشتریان",
  title: "آنچه صاحبان AURUM می‌گویند",
  score: "۴٫۹",
  scoreLabel: "از ۵ · بر پایه ۲۸۰ نظر خریداران",
  items: [
    { quote: "کیفیت ساخت فراتر از انتظارم بود. بعد از چند ماه هنوز دقتش در حد چند ثانیه در ماه است.", name: "آرمان کیانی", meta: "تهران", product: "Noir Classique", rating: 5 },
    { quote: "بسته‌بندی، گارانتی و پشتیبانی همه حرفه‌ای بود. به‌عنوان هدیه گرفتم و همسرم عاشقش شد.", name: "سارا مرادی", meta: "اصفهان", product: "Ivoire Doré", rating: 5 },
    { quote: "رنگ سبز صفحه زیر نور روز فوق‌العاده است؛ دقیقاً مثل عکس‌ها و حتی بهتر.", name: "مهدی رضایی", meta: "شیراز", product: "Verde Atelier", rating: 5 },
    { quote: "اولین ساعت مکانیکی‌ام بود و مشاورهٔ قبل از خرید خیلی کمکم کرد. انتخابم را عوض نمی‌کنم.", name: "نیلوفر احمدی", meta: "مشهد", product: "Bleu Minuit", rating: 5 },
    { quote: "ارسال دو‌روزه، اصالت کامل، کارت گارانتی و فاکتور رسمی. دقیقاً همان چیزی که از یک برند لوکس انتظار داشتم.", name: "کیان صادقی", meta: "تبریز", product: "Noir Classique", rating: 5 },
    { quote: "طراحی شیک و بی‌زمان است؛ هرجا می‌روم کسی می‌پرسد از کجا خریده‌ام.", name: "رضا حیدری", meta: "کرج", product: "Bleu Minuit", rating: 4 },
  ] as Testimonial[],
};

export const legalLinks = [
  { label: "قوانین و مقررات", href: "/terms" },
  { label: "حریم خصوصی", href: "/privacy" },
];

export const mobileNavText = { home: "خانه", cart: "سبد خرید", products: "محصولات" };

// REPLACE: اطلاعات زیر نمونه است؛ قبل از انتشار با اطلاعات واقعی کسب‌وکار جایگزین شود (docs/DEPLOYMENT.md)
export const business = {
  hours: "همه روزه ۱۰ تا ۲۰ · جمعه‌ها ۱۲ تا ۱۸",
  address: "تهران، خیابان ولیعصر، پلاک ۰۰۰",
  phone: { label: "۰۲۱-۰۰۰۰۰۰۰۰", href: "tel:+982100000000" },
  whatsapp: { label: "واتساپ", href: "https://wa.me/98900000000" },
  telegram: { label: "تلگرام", href: "https://t.me/aurum_watches" },
  instagram: { label: "اینستاگرام", href: "https://instagram.com/aurum.watches" },
  email: { label: "info@aurum.example", href: "mailto:info@aurum.example" },
};

export const contactText = {
  title: "با ما در تماس باشید",
  lead: "برای انتخاب ساعت، پیگیری سفارش یا گارانتی، از هر راهی که راحت‌ترید پیام بدهید.",
  address: "نشانی", hours: "ساعت پاسخگویی", faqTitle: "پرسش‌های متداول",
};

export const faq = [
  { q: "ارسال چقدر طول می‌کشد؟", a: "با پست پیشتاز ۳ تا ۵ روز کاری و با پیک اکسپرس روز بعد (فقط تهران و کرج). کد رهگیری پس از ارسال پیامک می‌شود." },
  { q: "ساعت‌ها اصل هستند؟", a: "بله. همهٔ ساعت‌ها با کارت گارانتی ۵ ساله و فاکتور رسمی تحویل می‌شوند." },
  { q: "اگر پسند نکردم چه می‌شود؟", a: "تا ۷ روز پس از تحویل می‌توانید کالای سالم و استفاده‌نشده را با بسته‌بندی اصلی مرجوع کنید." },
  { q: "می‌توانم بند ساعت را بعداً عوض کنم؟", a: "بله. هنگام خرید بند را انتخاب می‌کنید و بعد از خرید هم برای تعویض یا خرید بند اضافه با پشتیبانی هماهنگ کنید." },
  { q: "چه روش‌هایی برای پرداخت دارید؟", a: "پرداخت آنلاین از طریق درگاه بانکی و کارت‌به‌کارت." },
];

export const footer = {
  blurb: "ساعت‌های منتخب، اصل و ماندگار.",
  links: [
    { label: "همهٔ ساعت‌ها", href: "/products" },
    { label: "پرسش‌های متداول", href: "/contact#faq" },
    { label: "گارانتی و اصالت", href: "/terms#warranty" },
    { label: "ارسال و بازگشت", href: "/terms#shipping" },
    { label: "قوانین و مقررات", href: "/terms" },
    { label: "حریم خصوصی", href: "/privacy" },
    { label: "تماس با ما", href: "/contact" },
  ],
  copy: "© ۲۰۲۷ AURUM. تمامی حقوق محفوظ است.",
};

export const lookbookText = { eyebrow: "گالری", title: "نگاهی از نزدیک" };

export const checkoutText = {
  title: "تکمیل سفارش", empty: "سبد خرید شما خالی است", browse: "مشاهده پرفروش‌ها",
  steps: ["اطلاعات تماس", "نشانی تحویل", "روش ارسال", "روش پرداخت"],
  fields: { name: "نام و نام خانوادگی", phone: "شمارهٔ موبایل", province: "استان", city: "شهر", postal: "کد پستی", address: "نشانی کامل", note: "توضیحات (اختیاری)", choose: "انتخاب کنید" },
  errors: {
    name: "نام و نام خانوادگی را وارد کنید", phone: "شمارهٔ موبایل معتبر نیست (مثال: ۰۹۱۲۳۴۵۶۷۸۹)",
    province: "استان را انتخاب کنید", city: "شهر را وارد کنید", postal: "کد پستی باید ۱۰ رقم باشد", address: "نشانی را کامل‌تر بنویسید",
  } as Record<string, string>,
  summary: "خلاصه سفارش", subtotal: "جمع کالاها", shippingCost: "هزینهٔ ارسال", free: "رایگان", total: "مبلغ قابل پرداخت",
  place: "ثبت سفارش و پرداخت", placing: "در حال ثبت…",
  successTitle: "سفارش شما ثبت شد", successText: "جزئیات سفارش به‌زودی پیامک می‌شود. از اعتماد شما سپاسگزاریم.",
  number: "شمارهٔ سفارش", back: "بازگشت به فروشگاه", ship: "روش ارسال",
};

export const shippingOptions = [
  { id: "post", name: "پست پیشتاز بیمه‌شده", desc: "۳ تا ۵ روز کاری", price: 0 },
  { id: "courier", name: "پیک اکسپرس", desc: "تحویل فردا (تهران و کرج)", price: 350000 },
];
export const paymentOptions = [
  { id: "gateway", name: "پرداخت آنلاین", desc: "درگاه امن بانکی" },
  { id: "card", name: "کارت به کارت", desc: "اطلاعات حساب بعد از ثبت سفارش نمایش داده می‌شود" },
];
