"use client";

/**
 * HUD HEADER
 * ---------------------------------------------------------------------------
 * Sticky instrument bar: brand lockup, underline-sweep nav, a live UTC clock
 * readout that proves the page is a running system, and an animated drawer.
 */

import Image from "next/image";
import Link from "next/link";
import { ListIcon, XIcon } from "@phosphor-icons/react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { navigation, siteConfig } from "@/lib/site";
import type { inquiryProjects } from "@/lib/solutions";
import { InquiryLink } from "./inquiry-link";
import { GLIDE } from "./motion-primitives";
import { useHydratedReducedMotion } from "./use-hydrated-reduced-motion";

export function HudHeader({ projects }: { projects: typeof inquiryProjects }) {
  const [open, setOpen] = useState(false);
  const [clock, setClock] = useState("--:--:--");
  const reduceMotion = useHydratedReducedMotion();

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setClock(
        [now.getUTCHours(), now.getUTCMinutes(), now.getUTCSeconds()]
          .map((n) => String(n).padStart(2, "0"))
          .join(":"),
      );
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <header className="hud-header">
      <div className="hud-shell hud-header-inner">
        <Link className="hud-brand" href="/" aria-label={`${siteConfig.name} home`}>
          <Image
            src="/brand/construction-to-digital-mark.png"
            alt=""
            width={1106}
            height={765}
            sizes="34px"
            priority
          />
          <span className="hud-brand-type">
            <strong>Construction</strong>
            <span>to Digital</span>
          </span>
        </Link>

        <nav className="hud-nav" aria-label="Primary navigation">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hud-header-right">
          <span className="hud-clock">
            <i />
            {clock} UTC
          </span>

          <InquiryLink projects={projects} location="header" />

          <button
            className="hud-burger"
            type="button"
            aria-expanded={open}
            aria-controls="hud-drawer"
            aria-label={open ? "Close navigation" : "Open navigation"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <XIcon size={19} /> : <ListIcon size={19} />}
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="drawer"
            id="hud-drawer"
            className="hud-drawer"
            initial={reduceMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: 0.42, ease: GLIDE }}
          >
            <nav className="hud-shell" aria-label="Mobile navigation">
              {navigation.map((item) => (
                <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>
                  {item.label}
                </Link>
              ))}
              <InquiryLink projects={projects} location="mobile_navigation" onClick={() => setOpen(false)} />
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
