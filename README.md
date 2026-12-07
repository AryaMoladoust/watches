# AURUM — فروشگاه و معرفی برند ساعت

وب‌سایت فارسی (RTL) و موبایل‌محور برای یک مجموعهٔ ساعت‌فروشی: صفحهٔ اصلی با هیرو اسکرولی، پرفروش‌ها، نسخهٔ محدود، داستان برند، نظرات مشتریان، صفحهٔ محصول با تعویض بند، سبد خرید کشویی و صفحهٔ پرداخت.

## پشتهٔ فنی
- Next.js 14 (App Router) + TypeScript
- Framer Motion (انیمیشن و اسکرول‌سین‌ها) + Lenis (اسکرول نرم دسکتاپ)
- CSS Modules + توکن‌های سراسری در `app/globals.css` (بدون Tailwind)
- فونت‌ها: Vazirmatn (فارسی) و Cormorant Garamond (لاتین) از `next/font`
- دیتابیس هدف: **MongoDB** (طراحی و اسکریپت‌ها آماده است؛ اتصال هنوز انجام نشده) → `docs/DATABASE.md`

## شروع سریع
```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
npm run clean      # پاک کردن کش .next
npm run typecheck  # بررسی خطاهای TypeScript (پیش از push اجرا کنید)
```
اگر بعد از جابه‌جایی فایل‌ها خطای webpack دیدید: سرور را ببندید، `npm run clean` و دوباره `npm run dev`.

## مسیرها
| مسیر | توضیح |
|---|---|
| `/` | صفحهٔ اصلی |
| `/products` | همهٔ ساعت‌ها با فیلتر مردانه/زنانه (`?category=men\|women`) |
| `/products/[slug]` | صفحهٔ محصول (۱۶ محصول نمونه؛ `catalog` در `lib/content.ts`) |
| `/checkout` | تکمیل سفارش |
| `/terms` · `/privacy` | قوانین و مقررات · حریم خصوصی |
| `/contact` | تماس با ما و پرسش‌های متداول |

## ساختار پوشه‌ها (خلاصه)
```
app/                 layout، مسیرها، globals.css
components/
  cart/              CartProvider، CartDrawer (باتم‌شیت موبایل / کشوی دسکتاپ)
  checkout/          فرم پرداخت، خلاصهٔ سفارش
  catalog/           صفحهٔ محصولات (ProductsView، CatalogCard)
  layout/            Navbar، MobileNav (نوار پایین شیشه‌ای: خانه | سبد | محصولات)، Footer، Providers، SmoothScroll
  legal/ contact/    صفحه‌های قوانین/حریم خصوصی و تماس
  product/           صحنهٔ اسکرولی محصول، انتخاب بند، جزئیات
  sections/          Hero، TrustBar، Bestsellers، FeaturedBanner، Story، Testimonials
  ui/                Button، Eyebrow، Reveal، Carousel، CountUp، Countdown، Field، ImageSlot
  watch/             ساعت SVG (Watch) و بندها (Straps)
hooks/  lib/         useMediaQuery، content.ts، format.ts، motion.ts، provinces.ts
db/                  اسکریپت‌های ساخت و seed در MongoDB
docs/                مستندات
```

## وضعیت پروژه
آماده: UI کامل، سبد خرید (localStorage)، فرم پرداخت با اعتبارسنجی، تعویض بند با انیمیشن، نسخهٔ موبایل.
**هنوز آماده نیست (برای انتشار تجاری لازم است):** API و اتصال MongoDB، درگاه پرداخت واقعی، ورود کاربر، پنل مدیریت، عکس‌های واقعی محصول، آمار و نظرات واقعی.
جزئیات: `docs/DEPLOYMENT.md` (چک‌لیست انتشار).

## مستندات
- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) معماری و جریان داده
- [`docs/DESIGN-SYSTEM.md`](docs/DESIGN-SYSTEM.md) توکن‌ها، انیمیشن، قواعد UI
- [`docs/CONTENT.md`](docs/CONTENT.md) ویرایش محتوا، محصول، عکس
- [`docs/DATABASE.md`](docs/DATABASE.md) طراحی MongoDB
- [`docs/API.md`](docs/API.md) قرارداد API (برنامه‌ریزی‌شده)
- [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md) استقرار و چک‌لیست انتشار
- [`CONTRIBUTING.md`](CONTRIBUTING.md)، [`CHANGELOG.md`](CHANGELOG.md)، [`SECURITY.md`](SECURITY.md)، [`CLAUDE.md`](CLAUDE.md)
