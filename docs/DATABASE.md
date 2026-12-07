# طراحی دیتابیس (MongoDB)

> وضعیت: **طراحی و اسکریپت آماده است؛ اپ هنوز به دیتابیس وصل نیست** (داده در `lib/content.ts`).

## اصول
- MongoDB Atlas (Replica Set) تا تراکنش چندسندی (کاهش موجودی + ثبت سفارش) ممکن باشد.
- نام کالکشن جمع و کوچک؛ فیلدها `camelCase`؛ تاریخ‌ها `Date` (UTC).
- **پول = عدد صحیح تومان** با نوع Int64 (`NumberLong`)؛ هرگز `double`.
- قیمت‌ها در سفارش **snapshot** می‌شوند (تغییر بعدی قیمت محصول سفارش قدیمی را عوض نکند).
- قیمت را هرگز از کلاینت نپذیرید؛ سرور از `products` + `straps` بازمحاسبه کند.
- متن‌های UI (نام محصول، توضیح) فارسی؛ `slug` و `key` لاتین کوچک.

## کالکشن‌ها
| کالکشن | هدف | فاز |
|---|---|---|
| `products` | کاتالوگ ساعت‌ها | ۱ |
| `straps` | گزینه‌های بند و تفاوت قیمت | ۱ |
| `orders` | سفارش‌ها (snapshot) | ۱ |
| `counters` | شمارندهٔ شمارهٔ سفارش | ۱ |
| `reviews` | نظرات (خریدار تأییدشده) | ۲ |
| `users` | کاربران (ورود با پیامک) | ۲ |
| `carts` | سبد سرور-ساید (TTL) | ۲ |
| `settings` | بنر ویژه، گزینه‌های ارسال، تنظیمات سایت | ۲ |
| `media` | اسلات‌های عکس سایت (پر شدن از پنل ادمین) | ۲ |

### `products`
```jsonc
{
  "_id": ObjectId,
  "slug": "noir",                         // یکتا؛ آدرس صفحه
  "category": "men",                      // men | women | unisex (فیلتر /products)
  "name": "Noir Classique",
  "tag": "اتوماتیک · رزگلد",
  "desc": "…",
  "badge": "پرفروش",                      // اختیاری
  "price": NumberLong("86400000"),        // تومان
  "dial": "#0d0d0e",
  "metal": ["#f6dcc6", "#cf977a", "#7a4a38"],   // برای ساعت SVG تا زمان عکس واقعی
  "strapKeys": ["black", "cognac", "forest", "nato", "bracelet"],
  "images": [{ "url": "/products/noir-1.webp", "alt": "…", "kind": "gallery" }],
  "specs": [{ "label": "قطر کیس", "value": "۴۰ میلی‌متر" }],
  "rating": { "avg": 4.9, "count": 120 }, // محاسبه از reviews (denormalized)
  "soldCount": 340,                       // محاسبه از orders
  "stock": 12,
  "status": "active",                     // draft | active | archived
  "createdAt": ISODate, "updatedAt": ISODate
}
```
### `straps`
```jsonc
{ "key": "nato", "name": "پارچه‌ای ناتو", "kind": "fabric", "color": "#243049",
  "accent": "#c9a96e", "swatch": "repeating-linear-gradient(...)",
  "priceDelta": NumberLong("0"), "status": "active" }
```
### `orders`
```jsonc
{
  "orderNumber": "AU-123456",              // یکتا؛ از counters
  "userId": null,                          // فاز ۲
  "customer": { "name": "…", "phone": "09123456789" },
  "address": { "province": "تهران", "city": "تهران", "postalCode": "1234567890", "line": "…", "note": "…" },
  "items": [{ "productId": ObjectId, "slug": "noir", "name": "Noir Classique",
              "strapKey": "black", "strapName": "چرم مشکی",
              "unitPrice": NumberLong("86400000"), "qty": 1, "lineTotal": NumberLong("86400000") }],
  "shipping": { "method": "post", "name": "پست پیشتاز بیمه‌شده", "price": NumberLong("0") },
  "payment":  { "method": "gateway", "status": "pending", "refId": null, "paidAt": null },
  "totals":   { "subtotal": NumberLong("86400000"), "shipping": NumberLong("0"), "total": NumberLong("86400000") },
  "status": "pending",                     // pending|paid|processing|shipped|delivered|cancelled
  "statusHistory": [{ "status": "pending", "at": ISODate, "note": "" }],
  "createdAt": ISODate, "updatedAt": ISODate
}
```
### `reviews` (فاز ۲)
`{ productId, orderId, name, rating(1..5), body, status: pending|published|rejected, createdAt }` — فقط برای خریدار تأییدشده؛ میانگین در `products.rating` به‌روزرسانی شود.
### `media` (فاز ۲ — برای پنل ادمین)
هر عکس سایت یک **اسلات** با کلید پایدار است؛ UI با همین کلید عکس را می‌خواند و اگر `status: "empty"` بود کاشی خالی برندی نشان می‌دهد.
```jsonc
{ "key": "product.noir.gallery.1", "url": "https://cdn…/noir-1.webp", "alt": "…",
  "ratio": "4/5", "status": "filled", "updatedAt": ISODate, "updatedBy": "admin" }
```
کلیدهای فعلی (`lib/media.ts`): `home.story.workshop` · `home.lookbook.1..8` · `product.<slug>.card` · `product.<slug>.gallery.1..6`. اسکریپت seed همهٔ آن‌ها را خالی می‌سازد. پنل ادمین: آپلود → ذخیره در ذخیره‌ساز (S3/Cloudinary) → upsert روی `key` → `status: "filled"`.
### `users` (فاز ۲)
`{ phone (یکتا), name, addresses[], createdAt }`؛ ورود با کد یک‌بارمصرف پیامکی.
### `carts` (فاز ۲)
`{ ownerKey, lines:[{productId, strapKey, qty}], updatedAt }` با ایندکس TTL روی `updatedAt` (مثلاً ۳۰ روز).

## ایندکس‌ها
| کالکشن | ایندکس |
|---|---|
| products | `{slug:1}` unique · `{status:1, soldCount:-1}` · `{category:1, status:1}` |
| straps | `{key:1}` unique |
| orders | `{orderNumber:1}` unique · `{"customer.phone":1, createdAt:-1}` · `{status:1, createdAt:-1}` |
| reviews | `{productId:1, status:1, createdAt:-1}` |

همهٔ این‌ها در `db/init.mongosh.js` (به‌همراه اعتبارسنج `$jsonSchema`) تعریف شده است.

## نگاشت از `lib/content.ts`
| `content.ts` | MongoDB |
|---|---|
| `bestsellers.products[]` | `products` (`id` → `slug`، `price` → Int64) |
| `straps[]` | `straps` (`id` → `key`، `delta` → `priceDelta`) |
| `productPage.specs` | `products.specs` |
| `testimonials.items` | `reviews` (فقط نظرات واقعی) |
| `featured` | `settings` با `_id: "featured"` |
| `shippingOptions`, `paymentOptions` | `settings` با `_id: "shipping"` / `"payment"` |

## راه‌اندازی
```bash
# 1) متغیرها: .env.local (از .env.example)
# 2) ساخت کالکشن‌ها و ایندکس‌ها
mongosh "$MONGODB_URI" --file db/init.mongosh.js
# 3) داده اولیه (محصولات با status=draft؛ آمار صفر)
mongosh "$MONGODB_URI" --file db/seed.mongosh.js
```
سپس برای انتشار هر محصول: `stock` را بگذارید و `status: "active"`.

## اتصال از Next.js (الگوی پیشنهادی)
درایور رسمی `mongodb` + Zod. اتصال را در سطح ماژول کش کنید (در dev هر hot-reload اتصال جدید نسازد):
```ts
// lib/db.ts (پیشنهادی)
import { MongoClient } from "mongodb";
const g = globalThis as unknown as { _mongo?: Promise<MongoClient> };
export const clientPromise = (g._mongo ??= new MongoClient(process.env.MONGODB_URI!).connect());
export const getDb = async () => (await clientPromise).db(process.env.MONGODB_DB);
```
فقط در Server Component یا Route Handler (هرگز در کامپوننت Client).

## ثبت سفارش (الگوریتم)
1. ورودی را با Zod اعتبارسنجی کن؛ تعداد ≤ ۵.
2. محصولات و بندها را از DB بخوان؛ `unitPrice = price + priceDelta`؛ جمع‌ها را سرور حساب کند.
3. در یک تراکنش: کاهش `stock` (شرط `stock ≥ qty`) + `counters` برای `orderNumber` + درج `orders`.
4. ایجاد تراکنش درگاه؛ ذخیرهٔ `payment.refId`.
5. Callback درگاه: تطبیق مبلغ، idempotent، `payment.status = paid` و `status = paid`.
6. لغو/ناموفق: برگرداندن موجودی.

## پشتیبان‌گیری و عملیات
Atlas Backup (Point-in-time)؛ کاربر برنامه فقط `readWrite` روی `aurum`؛ IP allow-list؛ هشدار روی رشد کالکشن `orders`.

## نکتهٔ داده
`rating`/`soldCount` از دادهٔ واقعی ساخته شوند؛ seed عمداً صفر است. آمار و نظرات ساختگی در محیط تجاری قابل‌دفاع نیست.
