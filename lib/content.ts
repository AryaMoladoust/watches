export type Metal = [string, string, string]; // روشن، میانی، تیره

export const brand = "AURUM";

export const navLinks = [
  { label: "خانه", href: "#top" },
  { label: "پرفروش‌ها", href: "#bestsellers" },
  { label: "نسخه محدود", href: "#featured" },
  { label: "داستان ما", href: "#story" },
  { label: "تماس", href: "#footer" },
];

export const hero = {
  eyebrow: "کالکشن جدید ۲۰۲۷",
  lines: ["زمان را", "با شکوه", "به دست بگیر"],
  lead: "ساعت‌های مکانیکی و اتوماتیک با طراحی ماندگار؛ منتخب، اصل و با گارانتی معتبر.",
  primary: { label: "مشاهده پرفروش‌ها", href: "#bestsellers" },
  secondary: { label: "داستان برند", href: "#story" },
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

export type Product = {
  id: string; name: string; tag: string; price: string; rating: string; sold: string;
  badge?: string; dial: string; metal: Metal;
  image?: string; // مسیر عکس داخل public/ (مثلاً "/products/noir.webp")؛ اگه خالی باشه ساعت SVG نشون داده می‌شه
};

export const bestsellers = {
  eyebrow: "پرفروش‌ترین‌ها",
  title: "انتخاب مشتریان ما",
  all: "مشاهده همه",
  swipe: "بکشید تا بیشتر ببینید",
  add: "افزودن به سبد",
  currency: "تومان",
  products: [
    { id: "noir", name: "Noir Classique", tag: "اتوماتیک · رزگلد", price: "۸۶٬۴۰۰٬۰۰۰", rating: "۴٫۹", sold: "۳۴۰ فروش", badge: "پرفروش", dial: "#0d0d0e", metal: ROSE },
    { id: "verde", name: "Verde Atelier", tag: "اتوماتیک · شامپاین", price: "۱۱۸٬۹۰۰٬۰۰۰", rating: "۴٫۸", sold: "۲۱۰ فروش", badge: "جدید", dial: "#16302a", metal: CHAMP },
    { id: "bleu", name: "Bleu Minuit", tag: "اتوماتیک · استیل", price: "۱۵۴٬۰۰۰٬۰۰۰", rating: "۴٫۹", sold: "۱۸۰ فروش", dial: "#1b2540", metal: STEEL },
    { id: "ivoire", name: "Ivoire Doré", tag: "مکانیکی · شامپاین", price: "۱۹۲٬۵۰۰٬۰۰۰", rating: "۴٫۷", sold: "۱۴۰ فروش", dial: "#2b241b", metal: CHAMP },
  ] as Product[],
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
  secondary: { label: "مشاهده جزئیات", href: "#story" },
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

export const footer = {
  blurb: "ساعت‌های منتخب، اصل و ماندگار.",
  links: ["پرسش‌های متداول", "گارانتی", "ارسال و بازگشت", "تماس با ما"],
  social: ["اینستاگرام", "تلگرام", "واتساپ"],
  copy: "© ۲۰۲۷ AURUM. تمامی حقوق محفوظ است.",
};
