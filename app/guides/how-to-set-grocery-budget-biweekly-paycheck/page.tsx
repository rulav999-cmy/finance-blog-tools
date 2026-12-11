import type { Metadata } from "next";
import { GuideArticle } from "@/app/components/GuideArticle";
import { guides } from "@/app/content/guides";
export const metadata: Metadata = { title: "Grocery Budget With a Biweekly Paycheck", description: guides.paycheck.description };
export default function Page() { return <GuideArticle guide={guides.paycheck} />; }
