import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDownIcon, ArrowRightIcon, ArrowUpRightIcon, GameControllerIcon } from "@phosphor-icons/react/ssr";
import { JsonLd } from "@/components/json-ld";
import { ProductFaq } from "@/components/product-faq";
import { ridgeToRiches as game } from "@/lib/ridge-to-riches";
import { inquiryMailto, siteConfig } from "@/lib/site";

const cover = { url: game.image, width: game.width, height: game.height, alt: game.imageAlt };

export const metadata: Metadata = {
  title: game.seoTitle,
  description: game.seoDescription,
  alternates: { canonical: game.href },
  openGraph: {
    title: game.seoTitle, description: game.seoDescription, url: game.href, type: "website", images: [cover],
  },
  twitter: {
    card: "summary_large_image", title: game.seoTitle, description: game.seoDescription, images: [cover],
  },
};

function PreviewLink({ location }: { location: string }) {
  return (
    <a
      className="hud-btn"
      href={inquiryMailto(game.name, "preview")}
      data-analytics-event="contact_click"
      data-analytics-location={location}
      data-analytics-product={game.slug}
    >
      {game.cta}<ArrowUpRightIcon size={16} aria-hidden="true" />
    </a>
  );
}

export default function Page() {
  const canonical = `${siteConfig.url}${game.href}`;
  return (
    <main id="main-content" className="hud-main product-page game-page" data-product-theme="amber">
      <JsonLd data={[
        {
          "@context": "https://schema.org", "@type": "VideoGame", "@id": `${canonical}#game`,
          name: game.name, alternateName: `${game.name} / ${game.subtitle}`, url: canonical,
          image: `${siteConfig.url}${game.image}`, description: game.seoDescription,
          gamePlatform: ["Windows", "Web browser"], genre: "Business simulation",
        },
        {
          "@context": "https://schema.org", "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
            { "@type": "ListItem", position: 2, name: game.name, item: canonical },
          ],
        },
      ]} />
      <section className="product-hero">
        <div className="hud-shell">
          <nav className="product-breadcrumb hud-mono" aria-label="Breadcrumb">
            <Link href="/#showcase">Game showcase</Link><span aria-hidden="true">/</span>
            <span aria-current="page">{game.name}</span>
          </nav>
          <div className="product-hero-grid">
            <div>
              <p className="hud-eyebrow">{game.category} / {game.status}</p>
              <h1>{game.name}<span className="product-accent">{game.subtitle}</span></h1>
              <p className="product-intro">{game.detail}</p>
              <div className="product-actions">
                <PreviewLink location="game_hero" />
                <a className="hud-link" href="#gameplay">How to play<ArrowDownIcon size={15} aria-hidden="true" /></a>
              </div>
            </div>
            <figure>
              <Image
                src={game.image} alt={game.imageAlt} width={game.width} height={game.height}
                sizes="(max-width: 1000px) 92vw, 52vw" loading="eager"
              />
              <figcaption className="hud-mono">Official trailer artwork</figcaption>
            </figure>
          </div>
          <div className="product-connectors">
            <GameControllerIcon size={24} aria-hidden="true" />
            <span>Windows &amp; private browser builds</span>
            <span>Keyboard &amp; mouse or controller</span>
            <span>Two playable jobs</span>
          </div>
        </div>
      </section>
      <section className="product-section" id="gameplay">
        <div className="hud-shell">
          <div className="hud-index-rail"><span>Gameplay</span><i /><span>From knock to payday</span></div>
          <div className="product-benefits">
            {game.stages.map((stage, index) => (
              <article key={stage.title}>
                <span className="product-benefit-index hud-mono">0{index + 1}</span>
                <h2>{stage.title}</h2>
                <p>{stage.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="product-section">
        <div className="hud-shell product-faq-grid">
          <div>
            <p className="hud-eyebrow">{game.status}</p>
            <h2 className="hud-h2">Want to play?</h2>
            <div className="product-actions">
              <PreviewLink location="game_footer" />
              <Link className="hud-link" href="/#systems">Explore contractor tools<ArrowRightIcon size={16} aria-hidden="true" /></Link>
            </div>
          </div>
          <ProductFaq questions={game.questions} />
        </div>
      </section>
    </main>
  );
}
