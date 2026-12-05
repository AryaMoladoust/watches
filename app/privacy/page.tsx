import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";
import { privacy } from "@/lib/legal";

export const metadata: Metadata = { title: "حریم خصوصی | AURUM" };
export default function Page() { return <main><LegalPage doc={privacy} /></main>; }
