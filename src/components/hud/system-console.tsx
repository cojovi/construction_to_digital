"use client";

/**
 * SYSTEM CONSOLE
 * ---------------------------------------------------------------------------
 * The interactive core of the page. Contractor tools presented as selectable
 * channels on an instrument, with:
 *   - a `layoutId` indicator rail that physically slides between channels
 *   - an animated signal-flow diagram redrawn per system (SVG dash offset)
 *   - staggered capability readouts that decode in on channel change
 *   - full roving-tabindex keyboard support (arrows / home / end)
 */

import Link from "next/link";
import { ArrowRightIcon, ArrowUpRightIcon } from "@phosphor-icons/react";
import { AnimatePresence, motion } from "motion/react";
import { Fragment, useRef, useState } from "react";
import { SolutionIcon } from "@/components/solution-icon";
import { inquiryMailto, siteConfig } from "@/lib/site";
import type { Solution } from "@/lib/solutions";
import { GLIDE, SETTLE } from "./motion-primitives";
import { useHydratedReducedMotion } from "./use-hydrated-reduced-motion";

type Channel = Pick<Solution,
  "slug" | "href" | "theme" | "name" | "shortName" | "group" | "flow" | "category" |
  "status" | "icon" | "eyebrow" | "headline" | "summary" | "capabilities"
>;

export function SystemConsole({ solutions }: { solutions: readonly Channel[] }) {
  const [index, setIndex] = useState(0);
  const preview = useRef<HTMLDivElement>(null);
  const reduceMotion = useHydratedReducedMotion();
  const active = solutions[index];

  function move(next: number) {
    const normalized = (next + solutions.length) % solutions.length;
    setIndex(normalized);
    window.requestAnimationFrame(() => {
      document.getElementById(`channel-${solutions[normalized].slug}`)?.focus();
    });
  }

  return (
    <div className="hud-console">
      <div className="hud-channels" role="tablist" aria-orientation="vertical" aria-label="Contractor tools">
        {solutions.map((solution, i) => (
          <Fragment key={solution.slug}>
            {solution.group !== solutions[i - 1]?.group && (
              <div className="hud-channel-group hud-mono" role="presentation">{solution.group}</div>
            )}
            <div
              className="hud-channel-row"
              data-tool-theme={solution.theme}
              data-active={i === index}
              role="presentation"
            >
              <button
                id={`channel-${solution.slug}`}
                className="hud-channel"
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-controls="system-preview"
                tabIndex={i === index ? 0 : -1}
                data-active={i === index}
                onClick={(event) => {
                  setIndex(i);
                  // On narrow screens the panel sits below all six controls.
                  if (event.detail && window.matchMedia("(max-width: 1000px)").matches) {
                    preview.current?.scrollIntoView({ block: "nearest", behavior: reduceMotion ? "instant" : "smooth" });
                  }
                }}
                onKeyDown={(event) => {
                  if (event.key === "ArrowDown" || event.key === "ArrowRight") {
                    event.preventDefault();
                    move(i + 1);
                  }
                  if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
                    event.preventDefault();
                    move(i - 1);
                  }
                  if (event.key === "Home") {
                    event.preventDefault();
                    move(0);
                  }
                  if (event.key === "End") {
                    event.preventDefault();
                    move(solutions.length - 1);
                  }
                }}
              >
                {i === index && (
                  <motion.span
                    className="hud-channel-live"
                    layoutId="channel-live"
                    transition={reduceMotion ? { duration: 0 } : SETTLE}
                  />
                )}
                <span className="hud-channel-num" aria-hidden="true">0{i + 1}</span>
                <span className="hud-channel-icon">
                  <SolutionIcon name={solution.icon} size={22} />
                </span>
                <span className="hud-channel-copy">
                  <strong>{solution.shortName}</strong>
                  <small>{solution.category}</small>
                </span>
              </button>
              <Link
                className="hud-channel-open"
                href={solution.href}
                aria-label={`Open ${solution.shortName} page`}
                title={`Open ${solution.shortName}`}
                data-analytics-event="select_content"
                data-analytics-product={solution.slug}
                data-analytics-location="system_row"
              >
                <ArrowRightIcon size={17} aria-hidden="true" />
              </Link>
            </div>
          </Fragment>
        ))}
      </div>

      <div
        className="hud-console-screen"
        id="system-preview"
        ref={preview}
        role="tabpanel"
        aria-labelledby={`channel-${active.slug}`}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.article
            key={active.slug}
            id={`panel-${active.slug}`}
            className="hud-panel hud-console-panel"
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -12 }}
            transition={{ duration: reduceMotion ? 0 : 0.38, ease: GLIDE }}
          >
            <div className="hud-panel-edge">
              <span />
              <span />
              <span />
              <span />
            </div>

            <div className="hud-console-top">
              <span className="hud-status">
                <i />
                {active.status}
              </span>
              <span className="hud-mono">SYS / 0{index + 1}</span>
            </div>

            <SignalFlow channel={active} reduce={reduceMotion} />

            <p className="hud-eyebrow">{active.eyebrow}</p>
            <h3 className="hud-h3" style={{ fontSize: "clamp(1.5rem, 2.5vw, 2.2rem)" }}>
              {active.headline}
            </h3>
            <p className="hud-copy" style={{ marginBottom: 26 }}>{active.summary}</p>

            <motion.ul
              className="hud-caps"
              initial={reduceMotion ? false : "hidden"}
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.055, delayChildren: 0.1 } } }}
            >
              {active.capabilities.map((capability) => (
                <motion.li
                  key={capability}
                  variants={{
                    hidden: { opacity: 0, x: -10 },
                    show: { opacity: 1, x: 0, transition: SETTLE },
                  }}
                >
                  <i />
                  {capability}
                </motion.li>
              ))}
            </motion.ul>

            <div className="hud-console-foot">
              <Link
                className="hud-link"
                href={active.href}
                data-analytics-event="select_content"
                data-analytics-product={active.slug}
                data-analytics-location="system_preview"
              >
                Open {active.shortName}
                <ArrowRightIcon size={15} weight="bold" aria-hidden="true" />
              </Link>
              <a
                className="hud-link hud-accent"
                href={inquiryMailto(active.name)}
                data-analytics-event="contact_click"
                data-analytics-product={active.slug}
                data-analytics-location="system_preview"
              >
                {siteConfig.primaryCta}
                <ArrowUpRightIcon size={15} aria-hidden="true" />
              </a>
            </div>
          </motion.article>
        </AnimatePresence>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   SIGNAL FLOW — INPUT -> [system] -> OUTPUT with a REVIEW branch.
   The paths draw themselves on every channel change; a packet rides the wire.
   -------------------------------------------------------------------------- */

function SignalFlow({ channel, reduce }: { channel: Channel; reduce: boolean }) {
  const draw = {
    hidden: { pathLength: 0, opacity: 0 },
    show: (i: number) => ({
      pathLength: 1,
      opacity: 1,
      transition: { pathLength: { duration: 0.8, delay: 0.1 + i * 0.14, ease: GLIDE }, opacity: { duration: 0.2 } },
    }),
  };

  return (
    <div className="hud-flow" aria-hidden="true">
      <svg viewBox="0 0 660 210" preserveAspectRatio="none" className="hud-flow-svg">
        <motion.path
          d="M66 78 H275"
          custom={0}
          variants={reduce ? undefined : draw}
          initial={reduce ? undefined : "hidden"}
          animate={reduce ? undefined : "show"}
        />
        <motion.path
          d="M385 78 H594"
          custom={1}
          variants={reduce ? undefined : draw}
          initial={reduce ? undefined : "hidden"}
          animate={reduce ? undefined : "show"}
        />
        <motion.path
          d="M330 104 V166 H594 V94"
          custom={2}
          variants={reduce ? undefined : draw}
          initial={reduce ? undefined : "hidden"}
          animate={reduce ? undefined : "show"}
          className="branch"
        />
        {!reduce && (
          <motion.circle
            r="3.4"
            className="packet"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 1, 0], cx: [92, 262, 398, 568], cy: [78, 78, 78, 78] }}
            transition={{ duration: 2.6, repeat: Infinity, repeatDelay: 0.9, ease: "linear", delay: 0.9 }}
          />
        )}
      </svg>

      <span className="hud-flow-node in">{channel.flow[0]}</span>
      <span className="hud-flow-core">
        <SolutionIcon name={channel.icon} size={22} />
        {channel.shortName}
      </span>
      <span className="hud-flow-node out">{channel.flow[1]}</span>
      <span className="hud-flow-node review">Human review</span>
    </div>
  );
}
