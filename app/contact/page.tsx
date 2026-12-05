import type { Metadata } from "next";
import ContactView from "@/components/contact/ContactView";

export const metadata: Metadata = { title: "تماس با ما | AURUM" };
export default function Page() { return <main><ContactView /></main>; }
