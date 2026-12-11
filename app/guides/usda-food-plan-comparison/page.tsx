import type { Metadata } from "next";
import { GuideArticle } from "@/app/components/GuideArticle";
import { guides } from "@/app/content/guides";
export const metadata: Metadata = { title: "USDA Food Plans Compared", description: guides.comparison.description };
export default function Page() { return <GuideArticle guide={guides.comparison} />; }
