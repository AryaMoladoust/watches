# مشارکت

## جریان کار
1. شاخه از `main`: `feat/…`، `fix/…`، `docs/…`
2. تغییر کوچک و متمرکز؛ توضیح کوتاه در PR (چه، چرا، اسکرین‌شات دسکتاپ و موبایل)
3. قبل از PR: `npm run build` بدون خطا + بررسی دستی روی موبایل و دسکتاپ

## قواعد کد
- TypeScript `strict`؛ بدون `any` مگر با دلیل.
- کامپوننت‌ها در پوشهٔ مربوط؛ استایل با CSS Module همنام.
- Server Component پیش‌فرض است؛ `"use client"` فقط برای state، افکت یا انیمیشن.
- محتوا در `lib/content.ts`؛ ثابت‌های انیمیشن در `lib/motion.ts`.
- نام‌گذاری: کامپوننت `PascalCase`، هوک `useX`، کلاس CSS `camelCase`.
- پیام‌های commit: `feat: …`، `fix: …`، `docs: …`، `refactor: …`

## چک‌لیست UI
- RTL درست (از ویژگی‌های logical مثل `inline-start`/`padding-inline` استفاده شود)
- هدف لمسی حداقل ۴۴px، فونت فیلد ورودی ۱۶px
- حالت `:active` و `:focus-visible` برای کنترل‌ها
- کاهش حرکت (`prefers-reduced-motion`) رعایت شود
- بدون متن راهنما/نمایشی در UI نهایی

مستندات مرتبط: `docs/DESIGN-SYSTEM.md`.
