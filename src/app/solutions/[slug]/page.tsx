import { notFound, permanentRedirect } from "next/navigation";
import { portfolio } from "@/lib/solutions";

export const dynamicParams = false;
export function generateStaticParams() {
  return portfolio.map(({ slug }) => ({ slug }));
}

export default async function LegacySolutionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const solution = portfolio.find((project) => project.slug === slug);
  if (!solution) notFound();
  permanentRedirect(solution.href);
}
