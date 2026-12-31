import Image from "next/image";
import Link from "next/link";
import { InquiryLink } from "./inquiry-link";
import { inquiryProjects, solutions } from "@/lib/solutions";
import { ridgeToRiches as game } from "@/lib/ridge-to-riches";
import { navigation, siteConfig } from "@/lib/site";

export function HudFooter() {
  return (
    <footer className="hud-footer" id="about">
      <div className="hud-shell hud-footer-top">
        <div>
          <Image
            className="hud-footer-mark"
            src="/brand/construction-to-digital-mark.png"
            alt="Construction to Digital logo mark"
            width={1106}
            height={765}
            sizes="96px"
          />
          <p className="hud-eyebrow">{siteConfig.tagline}</p>
          <h2 className="hud-h2" style={{ maxWidth: "18ch" }}>
            Built by someone who knows the workflow.
          </h2>
          <p className="hud-copy" style={{ marginBottom: 30 }}>
            We build tools for the people who measure plans, price materials,
            schedule crews and check the numbers before payroll.
          </p>
          <InquiryLink projects={inquiryProjects} location="footer" />
        </div>

        <div className="hud-footer-cols">
          <div>
            <p>Contractor tools</p>
            {solutions.map((solution) => (
              <Link key={solution.slug} href={solution.href}>
                {solution.shortName}
              </Link>
            ))}
          </div>
          <div>
            <p>Navigate</p>
            {navigation.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
            <Link href="/contact">Contact</Link>
            <Link href={game.href}>{game.name} game</Link>
            <Link href="/privacy">Privacy</Link>
            <Link href="/agents">For agents</Link>
          </div>
        </div>
      </div>

      <div className="hud-shell hud-footer-bottom">
        <span>© {new Date().getFullYear()} Construction to Digital</span>
        <span>Fort Worth, Texas — built for the trades</span>
        <Link href="/#top">Return to top ↑</Link>
      </div>
    </footer>
  );
}
