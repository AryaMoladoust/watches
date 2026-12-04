# AURUM — Next.js 14 + Framer Motion + Lenis

    npm install
    npm run dev

## ساختار
- `lib/content.ts`   همهٔ متن‌ها، قیمت‌ها و محصولات (فقط اینجا ویرایش کن)
- `lib/motion.ts`    ease و تنظیمات مشترک انیمیشن
- `hooks/`           هوک‌های مشترک
- `components/ui`    اجزای کوچک قابل‌استفادهٔ مجدد (Button, Eyebrow, Reveal, CountUp)
- `components/layout` Navbar, Footer, Providers, SmoothScroll
- `components/watch` ساعت SVG (props: dial, metal, strap, live)
- `components/sections/*` هر سکشن یک پوشه با CSS Module خودش
- `app/globals.css`  توکن‌های رنگ/فاصله و استایل پایه

## عکس‌ها
- عکس محصول: فایل رو توی `public/products/` بذار و در `lib/content.ts` فیلد `image: "/products/noir.webp"` رو به محصول اضافه کن.
- عکس مشتری: فیلد `photo` در `testimonials.items`.
- عکس کارگاه: کامپوننت `ImageSlot` در `Story.tsx` (پراپ `src`).

## اگه ارور webpack دیدی
    npm run clean   (یا پوشهٔ .next رو پاک کن) و دوباره npm run dev
