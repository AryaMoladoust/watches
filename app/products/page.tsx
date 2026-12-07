import type { Metadata } from "next";
import ProductsView from "@/components/catalog/ProductsView";

export const metadata: Metadata = {
  title: "همهٔ ساعت‌ها | AURUM",
  description: "ساعت‌های مردانه و زنانه AURUM؛ مکانیکی، اتوماتیک و کوارتز با گارانتی معتبر",
};

export default function Page({ searchParams }: { searchParams: { category?: string } }) {
  const c = searchParams.category;
  return <main><ProductsView initial={c === "men" || c === "women" ? c : "all"} /></main>;
}
