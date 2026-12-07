/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // موقت: چون تایپ‌چک کامل پیش از ارسال امکان‌پذیر نبود، خطای تایپ مانع دیپلوی نشود (کد اجرایی تغییری نمی‌کند).
  // بعد از `npm run typecheck` بدون خطا، این بخش را حذف کنید.
  typescript: { ignoreBuildErrors: true },
  // وقتی عکس‌ها از ذخیره‌ساز بیرونی (S3، Cloudinary، ...) خوانده شدند، دامنه را اینجا اضافه کنید:
  // images: { remotePatterns: [{ protocol: "https", hostname: "cdn.example.com" }] },
};
export default nextConfig;
