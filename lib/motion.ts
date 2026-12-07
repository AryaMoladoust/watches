export const ease = [0.23, 1, 0.32, 1] as const;
// margin پایین مثبت: انیمیشن کمی «قبل از» رسیدن به صفحه شروع می‌شود تا در اسکرول سریع جای خالی دیده نشود
export const revealViewport = { once: true, margin: "0px 0px 14% 0px" } as const;
export const MOBILE_QUERY = "(max-width: 860px)";
export const COMPACT_QUERY = "(max-width: 1000px)"; // چیدمان تک‌ستونه برای صفحهٔ محصول (موبایل و تبلت عمودی)
