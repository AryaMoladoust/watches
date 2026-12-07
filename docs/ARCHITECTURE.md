# معماری

## رندرینگ
- `app/layout.tsx` (Server): فونت‌ها، `Providers` (MotionConfig + SmoothScroll + CartProvider)، `Navbar`، `Footer`، `CartDrawer`.
- صفحات `app/page.tsx`، `app/products/[slug]/page.tsx` (با `generateStaticParams`)، `app/checkout/page.tsx` Server هستند و کامپوننت‌های Client را رندر می‌کنند.
- هر چیزی که state/افکت/انیمیشن دارد `"use client"` است (Hero، ProductView، CartDrawer، Carousel، …).

## جریان داده (فعلی)
```
lib/content.ts  ──►  کامپوننت‌ها   (محصولات، بندها، متن‌ها، گزینه‌های ارسال/پرداخت)
CartProvider    ──►  localStorage("aurum-cart-v1")   فقط { productId, strapId, qty }
```
قیمت هر خط از روی `content.ts` محاسبه می‌شود: `(price + strap.delta) × qty`.
- صفحهٔ محصول موبایل/تبلت (≤1000): همان ستون flex؛ کادر رنگ‌ها ثابت بالای ناحیهٔ `--navZone` (نوار ناوبری)، اطلاعات فاز ۲ در ستون flex بالای کادر؛ مقصد ساعت با `offsetTop` اندازه‌گیری و در `ProductView` به px تبدیل می‌شود. هیرو موبایل هم همین تکنیک (قاب ۲ برابر ناحیه) را دارد.
- صفحهٔ محصول (دسکتاپ ≥1001): ستون flex  عنوان ← ناحیهٔ ساعت ← کادر رنگ‌ها. ناحیهٔ ساعت از «زیر قیمت» تا «بالای کادر رنگ‌ها» است و قاب ساعت ۲ برابر آن (کیس ≈ ۵۰٪ قاب)؛ پس شیشه هرگز زیر متن نمی‌رود، در هر ارتفاعی. موبایل/تبلت (≤1000): چیدمان absolute با اعداد `svh`. در ارتفاع ≤760 نشان و نوع عنوان حذف می‌شوند.
**جریان هدف** (پس از اتصال دیتابیس): `MongoDB → API/Server Components → UI`؛ سرور قیمت را بازمحاسبه می‌کند (`docs/DATABASE.md`، `docs/API.md`).

## ناوبری و صفحه‌های ثابت
- `Navbar` (بالا): دسکتاپ لینک‌ها + سبد؛ موبایل فقط لوگو. `MobileNav` (پایین، ≤860): خانه/سبد/محصولات. صفحهٔ `/products`: `ProductsView` (فیلتر کلاینتی با `layoutId`، URL با `replaceState`) و `CatalogCard`؛ شبکهٔ ۲ ستونه موبایل، ۳ تبلت، ۴ دسکتاپ.
- `/terms`، `/privacy` با `LegalPage` و داده در `lib/legal.ts`؛ `/contact` با `ContactView` و داده در `lib/content.ts` (`business`, `faq`).

## اسکرول‌سین‌ها
- Hero و صفحهٔ محصول: بخش بلند + `position:sticky` داخلی + `useScroll({target, offset})` + `useSpring` + `useTransform`.
- مقادیر مقصد برای موبایل/دسکتاپ با `useMediaQuery` انتخاب می‌شوند (`MOBILE_QUERY` = 860، `COMPACT_QUERY` = 1000).
- چرخ‌دنده‌های «داستان برند»: سه `motion.g` با نسبت دندهٔ واقعی.

## ساعت (SVG)
- `Watch.tsx`: عقربه‌ها با `setAttribute` و `requestAnimationFrame` (بدون ری‌رندر)؛ با `IntersectionObserver` وقتی دیده نمی‌شود متوقف می‌شود.
- `Straps.tsx`: سه نوع (چرم/فلز/پارچه)؛ تعویض بند با `AnimatePresence` (خروج سریع‌تر از ورود).

## سبد خرید
- `CartProvider`: `lines`, `add`, `setQty` (حداکثر ۵), `remove`, `clear`, `open/close`, `ready`.
- `CartDrawer`: موبایل باتم‌شیت (درگ با pointer events، آستانهٔ ۱۱۰px یا سرعت)، دسکتاپ کشوی کناری؛ قفل اسکرول، تلهٔ فوکوس، Esc بدون انیمیشن، `data-lenis-prevent`.

## اسلات‌های عکس
`lib/media.ts` کلیدهای ثابت می‌سازد؛ `ImageSlot` هر کدام را با `data-slot` و کاشی خالی نشان می‌دهد. `Lookbook` (۸ کاشی)، گالری ۶تایی صفحهٔ محصول و عکس کارگاه از این‌ها استفاده می‌کنند.

## نقاط شکست
`700` اسلایدر افقی · `860` موبایل · `1000` چیدمان تک‌ستونهٔ محصول و پرداخت · `1100` گرید دو ستونه.

## عملکرد
- انیمیشن فقط `transform/opacity`؛ حلقهٔ عقربه‌ها خارج از دید متوقف.
- Lenis فقط برای ماوس/تاچ‌پد؛ روی موبایل اسکرول بومی.
- عکس‌ها با `next/image`؛ دامنه‌های بیرونی در `next.config.mjs → images.remotePatterns`.
