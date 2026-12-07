/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // وقتی عکس‌ها از ذخیره‌ساز بیرونی (S3، Cloudinary، ...) خوانده شدند، دامنه را اینجا اضافه کنید:
  // images: { remotePatterns: [{ protocol: "https", hostname: "cdn.example.com" }] },
};
export default nextConfig;
