"use client";

import { ArrowUpRightIcon } from "@phosphor-icons/react";
import { usePathname } from "next/navigation";
import { demoMailto, inquiryMailto, siteConfig } from "@/lib/site";
import type { inquiryProjects } from "@/lib/solutions";

type Props = {
  projects: typeof inquiryProjects;
  location: "header" | "mobile_navigation" | "footer";
  onClick?: () => void;
};

// The shared layout survives navigation. Re-evaluate the email target on each route.
export function InquiryLink({ projects, location, onClick }: Props) {
  const pathname = usePathname();
  const project = projects.find(({ href }) => href === pathname);
  return (
    <a
      className={location === "footer" ? "hud-link" : "hud-btn"}
      href={project ? inquiryMailto(project.name, project.intent) : demoMailto}
      data-analytics-event={project ? "contact_click" : "generate_lead"}
      data-analytics-product={project?.slug}
      data-analytics-location={location}
      onClick={onClick}
    >
      {project?.cta ?? siteConfig.primaryCta}
      <ArrowUpRightIcon size={15} weight="bold" aria-hidden="true" />
    </a>
  );
}
