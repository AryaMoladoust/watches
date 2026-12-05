# قرارداد API (برنامه‌ریزی‌شده — هنوز پیاده‌سازی نشده)

Route Handlerهای `app/api/**/route.ts`؛ همه JSON. خطا: `{ "error": { "code": "VALIDATION", "message": "…", "fields": { "phone": "…" } } }` با کد HTTP مناسب.

## عمومی
| متد و مسیر | توضیح |
|---|---|
| `GET /api/products` | لیست محصولات `active` (`?sort=popular\|price`) |
| `GET /api/products/:slug` | یک محصول + بندهای مجاز |
| `GET /api/straps` | بندهای فعال |
| `POST /api/cart/price` | بدنه: `{ lines:[{slug, strapKey, qty}] }` → قیمت‌های محاسبه‌شده سرور |
| `POST /api/orders` | ثبت سفارش (بدنه مطابق فرم پرداخت) → `{ orderNumber, paymentUrl }` |
| `GET /api/orders/:orderNumber` | وضعیت سفارش (با توکن یا شمارهٔ موبایل تأییدشده) |
| `POST /api/payments/callback` | بازگشت از درگاه (idempotent) |
| `GET /api/reviews?slug=` | نظرات منتشرشده (فاز ۲) |

## نمونهٔ `POST /api/orders`
```json
{
  "customer": { "name": "…", "phone": "09123456789" },
  "address": { "province": "تهران", "city": "تهران", "postalCode": "1234567890", "line": "…", "note": "" },
  "shipping": "post",
  "payment": "gateway",
  "lines": [{ "slug": "noir", "strapKey": "black", "qty": 1 }]
}
```
پاسخ ۲۰۱: `{ "orderNumber": "AU-123456", "totals": { "subtotal": 86400000, "shipping": 0, "total": 86400000 }, "paymentUrl": "https://…" }`

## قواعد
- سرور قیمت و جمع را از DB بازمحاسبه می‌کند؛ مقدار ارسالی کلاینت نادیده گرفته می‌شود.
- اعتبارسنجی هم‌قاعده با فرم: موبایل `^09\d{9}$`، کد پستی ۱۰ رقم، `qty` بین ۱ و ۵.
- Rate limit روی `POST /api/orders` و ورود.
- مدیریت (فاز ۲): `/api/admin/**` با احراز هویت و نقش.
