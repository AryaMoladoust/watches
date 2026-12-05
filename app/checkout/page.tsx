import type { Metadata } from "next";
import CheckoutView from "@/components/checkout/CheckoutView";

export const metadata: Metadata = { title: "تکمیل سفارش | AURUM" };

export default function CheckoutPage() {
  return <main><CheckoutView /></main>;
}
