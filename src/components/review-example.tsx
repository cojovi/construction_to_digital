"use client";

import { useState } from "react";
import type { ReviewScenario } from "@/lib/product-details";

const choices = {
  pitch: ["Original plan", "Revised plan"],
  cost: ["Approved cost", "Late bill"],
};

export function ReviewExample({ scenario, title }: { scenario: ReviewScenario; title: string }) {
  const [changed, setChanged] = useState(false);

  return (
    <aside id="example" className="product-sequence review-example" aria-labelledby="example-title">
      <div className="product-sequence-head hud-mono">
        <span>Interactive example</span>
        <span>Sample data</span>
      </div>
      <h2 id="example-title">{title}</h2>
      <div className="example-options" role="group" aria-labelledby="example-title">
        {choices[scenario].map((choice, index) => (
          <button
            key={choice}
            type="button"
            aria-pressed={changed === (index === 1)}
            onClick={() => setChanged(index === 1)}
          >
            {choice}
          </button>
        ))}
      </div>
      <div aria-live="polite" aria-atomic="true">
        {scenario === "pitch" ? <PitchExample changed={changed} /> : <CostExample changed={changed} />}
      </div>
    </aside>
  );
}

function PitchExample({ changed }: { changed: boolean }) {
  const rise = changed ? 9 : 6;
  // Equal slopes over a 30 × 40 ft rectangle, without waste or overhangs.
  const squares = (30 * 40 / 100) * Math.hypot(1, rise / 12);
  const ridge = 102 - 10 * rise;

  return (
    <>
      <svg className="example-roof" viewBox="0 0 320 126" aria-hidden="true">
        <path d="M40 102H280 M54 102V122 M266 102V122" stroke="currentColor" opacity=".55" />
        <path d={`M40 102 L160 ${ridge} L280 102`} fill="var(--hud-cyan-veil)" stroke="currentColor" strokeWidth="2.5" />
        <path d={`M160 ${ridge} V102`} stroke="currentColor" strokeDasharray="3 4" />
        {changed && <path d="M40 102 L160 42 L280 102" fill="none" stroke="var(--product-muted)" strokeDasharray="4 4" />}
        <circle cx="160" cy={ridge} r="4" fill="currentColor" />
        <text x="266" y="48" textAnchor="middle" fill="currentColor">{rise}/12</text>
      </svg>
      <dl className="example-values">
        <div><dt>Footprint</dt><dd>1,200 sq ft</dd></div>
        <div><dt>Roof pitch</dt><dd>{rise}/12</dd></div>
        <div><dt>Before waste</dt><dd>{squares.toFixed(2)} squares</dd></div>
      </dl>
      <p className="example-note">
        {changed
          ? "The steeper pitch adds 1.58 squares. Review the new labor rate and material quantities before accepting the revision."
          : "This gable roof has two equal slopes. Select the revised plan to see how the same footprint needs more roofing."}
      </p>
    </>
  );
}

const dollars = new Intl.NumberFormat("en-US", {
  style: "currency", currency: "USD", maximumFractionDigits: 0,
});

function CostExample({ changed }: { changed: boolean }) {
  const invoice = 20000;
  const cost = changed ? 15500 : 14000;

  return (
    <>
      <div className="example-split" aria-hidden="true">
        <div><span>Direct cost</span><span>Job profit</span></div>
        <div className="example-bar"><span style={{ width: `${cost / invoice * 100}%` }} /></div>
      </div>
      <dl className="example-values">
        <div><dt>Sales invoice</dt><dd>{dollars.format(invoice)}</dd></div>
        <div><dt>Direct cost</dt><dd>{dollars.format(cost)}</dd></div>
        <div><dt>Job profit</dt><dd>{dollars.format(invoice - cost)}</dd></div>
        <div><dt>Commission</dt><dd data-held={changed}>{changed ? "Needs review" : "Approved"}</dd></div>
      </dl>
      <p className="example-note">
        {changed
          ? "A $1,500 material bill reduced profit. FAFO cleared the approval and put the payroll transfer on hold until finance reviews the new split."
          : "The commission is eligible for payroll review. Select Late bill to see what happens when a new cost comes in."}
      </p>
    </>
  );
}
