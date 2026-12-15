import { notFound } from "next/navigation";
import { hasLocale } from "@/lib/i18n";
import { getDictionary } from "@/i18n/dict";
import { FaithFacts } from "@/components/home/faith-facts";

export default async function FaithFactsPage({ params }: PageProps<"/[lang]/faith-facts">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const d = getDictionary(lang);
  return <FaithFacts lang={lang} d={d.facts} />;
}
