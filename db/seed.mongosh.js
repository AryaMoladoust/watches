/*
  داده اولیهٔ محصولات و بندها (معادل lib/content.ts)
  اجرا:  mongosh "$MONGODB_URI" --file db/seed.mongosh.js
  upsert بر اساس slug/key؛ چند بار اجرا کردن بی‌خطر است.
  توجه: rating و soldCount عمداً صفر هستند؛ آمار واقعی از سفارش‌ها و نظرها محاسبه می‌شود.
*/
const d = db.getSiblingDB(process.env.MONGODB_DB || "aurum");
const now = new Date();

const straps = [
  { key: "black",   name: "چرم مشکی",       kind: "leather", color: "#1a1411", swatch: "#1a1411", priceDelta: NumberLong("0") },
  { key: "cognac",  name: "چرم کنیاکی",     kind: "leather", color: "#6b3a21", swatch: "#6b3a21", priceDelta: NumberLong("0") },
  { key: "forest",  name: "چرم سبز جنگلی",  kind: "leather", color: "#1f3a2d", swatch: "#1f3a2d", priceDelta: NumberLong("2000000") },
  { key: "nato",    name: "پارچه‌ای ناتو",   kind: "fabric",  color: "#243049", accent: "#c9a96e", swatch: "repeating-linear-gradient(90deg,#243049 0 7px,#c9a96e 7px 10px)", priceDelta: NumberLong("0") },
  { key: "bracelet",name: "دستبند فلزی",    kind: "metal",   color: "#aeb4bd", swatch: "linear-gradient(135deg,#f6dcc6,#cf977a 55%,#7a4a38)", priceDelta: NumberLong("14000000") },
];
straps.forEach((s) => d.straps.updateOne({ key: s.key }, { $set: { ...s, status: "active" } }, { upsert: true }));

const ROSE = ["#f6dcc6", "#cf977a", "#7a4a38"], CHAMP = ["#f3e6bf", "#c9a96e", "#7a6232"], STEEL = ["#f2f2f2", "#aeb4bd", "#5d636e"];
const specs = [
  { label: "قطر کیس", value: "۴۰ میلی‌متر" }, { label: "موومنت", value: "اتوماتیک ۲۱ جواهر" },
  { label: "ذخیرهٔ انرژی", value: "۴۲ ساعت" }, { label: "ضدآب", value: "۱۰۰ متر" },
  { label: "شیشه", value: "یاقوت کبود ضدخش" }, { label: "گارانتی", value: "۵ سال" },
];
const strapKeys = straps.map((s) => s.key);
const products = [
  { slug: "noir", name: "Noir Classique", tag: "اتوماتیک · رزگلد", price: NumberLong("86400000"), badge: "پرفروش", dial: "#0d0d0e", metal: ROSE,
    desc: "صفحهٔ مشکی با پرداخت سان‌برست، کیس رزگلد و موومنت اتوماتیک ۲۱ جواهر. ساعتی که هم با کت‌وشلوار می‌نشیند و هم با پیراهن ساده." },
  { slug: "verde", name: "Verde Atelier", tag: "اتوماتیک · شامپاین", price: NumberLong("118900000"), badge: "جدید", dial: "#16302a", metal: CHAMP,
    desc: "صفحهٔ سبز جنگلی که زیر نور روز عمق پیدا می‌کند، با کیس شامپاین و شیشهٔ یاقوت کبود ضدخش." },
  { slug: "bleu", name: "Bleu Minuit", tag: "اتوماتیک · استیل", price: NumberLong("154000000"), dial: "#1b2540", metal: STEEL,
    desc: "آبی نیمه‌شب و استیل ضدزنگ؛ طراحی اسپرت-شیک با مقاومت ۱۰۰ متری در برابر آب." },
  { slug: "ivoire", name: "Ivoire Doré", tag: "مکانیکی · شامپاین", price: NumberLong("192500000"), dial: "#2b241b", metal: CHAMP,
    desc: "موومنت مکانیکی کوک‌دستی با صفحهٔ عاجی-قهوه‌ای؛ انتخاب کلکسیونرها و دوستداران سنت ساعت‌سازی." },
];
products.forEach((p) =>
  d.products.updateOne(
    { slug: p.slug },
    { $set: { ...p, specs, strapKeys, images: [], rating: { avg: 0, count: 0 }, soldCount: 0, stock: 0, status: "draft", updatedAt: now },
      $setOnInsert: { createdAt: now } },
    { upsert: true }
  )
);
// اسلات‌های عکس (خالی)؛ پنل ادمین بر اساس key آن‌ها را پر می‌کند (docs/DATABASE.md → media)
const slots = [{ key: "home.story.workshop", ratio: "16/10", alt: "کارگاه AURUM" }];
for (let i = 1; i <= 8; i++) slots.push({ key: "home.lookbook." + i, ratio: "4/5", alt: "گالری " + i });
products.forEach((p) => { for (let i = 1; i <= 6; i++) slots.push({ key: "product." + p.slug + ".gallery." + i, ratio: "4/5", alt: p.name + " " + i }); });
slots.forEach((s) => d.media.updateOne({ key: s.key }, { $setOnInsert: { ...s, status: "empty", updatedAt: now } }, { upsert: true }));

print("Seeded " + products.length + " products (status: draft) and " + straps.length + " straps and " + slots.length + " empty media slots. Set stock and status:'active' to publish.");
