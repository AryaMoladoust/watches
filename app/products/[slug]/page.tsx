import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductView from "@/components/product/ProductView";
import { bestsellers, getProduct } from "@/lib/content";

type Params = { params: { slug: string } };

export function generateStaticParams() {
  return bestsellers.products.map((p) => ({ slug: p.id }));
}
export function generateMetadata({ params }: Params): Metadata {
  const p = getProduct(params.slug);
  return { title: p ? `${p.name} | AURUM` : "AURUM", description: p?.desc };
}
export default function ProductPage({ params }: Params) {
  const p = getProduct(params.slug);
  if (!p) notFound();
  return <main><ProductView product={p} /></main>;
}
