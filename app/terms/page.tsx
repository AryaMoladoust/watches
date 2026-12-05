import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";
import { terms } from "@/lib/legal";

export const metadata: Metadata = { title: "قوانین و مقررات | AURUM" };
export default function Page() { return <main><LegalPage doc={terms} /></main>; }
