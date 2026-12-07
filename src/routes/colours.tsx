import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Accessibility,
  Blend,
  CaseSensitive,
  Check,
  Component,
  Layers,
  MousePointer2,
  Palette,
  Type,
} from "lucide-react";
import { swatches, type Swatch } from "@/data/content";
import { copyText } from "@/lib/copy";
import { cn } from "@/lib/cn";

export const Route = createFileRoute("/colours")({
  component: ColoursPage,
  head: () => ({
    meta: [
      { title: "Brand Colours — Ha Freelance" },
      {
        name: "description",
        content:
          "Brand colours for Ha Freelance. Primary background #3B35AF, webpage sections #32288C, plus paper, ink, and brass.",
      },
    ],
  }),
});

const icons = [
  { name: "Components", Icon: Component, hex: "#3B35AF", on: "#F6F3EC" },
  { name: "Type", Icon: Type, hex: "#32288C", on: "#F6F3EC" },
  { name: "Shadow", Icon: Layers, hex: "#221C62", on: "#F6F3EC" },
  { name: "Colour", Icon: Palette, hex: "#D4A24C", on: "#1B1740" },
  { name: "Tokens", Icon: Blend, hex: "#A39EE0", on: "#1B1740" },
  { name: "Pointer", Icon: MousePointer2, hex: "#F6F3EC", on: "#1B1740" },
  { name: "Access", Icon: Accessibility, hex: "#D9D6F2", on: "#1B1740" },
  { name: "Labels", Icon: CaseSensitive, hex: "#1B1740", on: "#F6F3EC" },
];

function ColoursPage() {
  const [selected, setSelected] = useState<Swatch>(swatches[0]);
  const [copied, setCopied] = useState("");

  async function choose(swatch: Swatch) {
    setSelected(swatch);
    const ok = await copyText(swatch.hex);
    if (!ok) return;
    setCopied(swatch.hex);
    window.setTimeout(() => setCopied((current) => (current === swatch.hex ? "" : current)), 1500);
  }

  return (
    <div className="mx-auto max-w-6xl px-5 py-12 md:px-8 md:py-16">
      <p className="text-label font-semibold uppercase tracking-label text-mist">Design system</p>
      <h1 className="mt-3 max-w-3xl text-4xl font-light tracking-display md:text-display">Brand colours</h1>
      <p className="mt-4 max-w-2xl text-lg leading-body text-mist">
        Primary background is #3B35AF. Webpage sections use #32288C. Everything else is named, and every swatch shows its hex.
      </p>

      <div
        className="mt-8 rounded-sheet border border-paper/20 p-6 transition-colors duration-200 ease-out md:p-10"
        style={{
          backgroundColor: selected.hex,
          color: selected.on === "paper" ? "var(--color-paper)" : "var(--color-ink)",
        }}
      >
        <p className="text-label font-semibold uppercase tracking-label opacity-80">{selected.group}</p>
        <p className="mt-3 text-4xl font-light tracking-display md:text-5xl">{selected.name}</p>
        <p className="mt-3 font-medium tabular-nums">{selected.hex}</p>
        <p className="mt-4 max-w-xl text-sm leading-body md:text-base">{selected.usage}</p>
        <p className="mt-4 text-sm" aria-live="polite">
          {copied === selected.hex ? "Copied to clipboard." : "Select a swatch to copy its hex."}
        </p>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {swatches.map((swatch) => {
          const active = selected.hex === swatch.hex;
          return (
            <button
              key={swatch.hex}
              type="button"
              onClick={() => choose(swatch)}
              aria-pressed={active}
              className={cn(
                "swatch min-h-36 rounded-card border border-paper/25 p-4 text-left",
                active && "outline outline-2 outline-offset-4 outline-brass",
              )}
              style={{
                backgroundColor: swatch.hex,
                color: swatch.on === "paper" ? "#F6F3EC" : "#1B1740",
              }}
            >
              <span className="flex items-center justify-between gap-2 text-xs font-semibold uppercase tracking-label">
                {swatch.group}
                {copied === swatch.hex ? <Check className="size-4" aria-hidden="true" /> : null}
              </span>
              <span className="mt-6 block text-lg font-medium">{swatch.name}</span>
              <span className="mt-1 block text-sm tabular-nums">{swatch.hex}</span>
            </button>
          );
        })}
      </div>

      <section className="mt-14">
        <h2 className="text-h3 font-semibold">How to use them</h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-2">
          {[
            ["Primary", "Indigo is the room, not a highlight. Canvas is the page. Section marks a change of band. Night is the footer."],
            ["Secondary", "Paper holds essays, cards, and fields. Mist is secondary text on indigo. Periwinkle is a supporting fill, not body text."],
            ["Accent", "Brass is the only accent: focus, the active rule, one mark. It is not used for small text."],
            ["Contrast", "Text on indigo is paper or mist. Text on paper is ink. If a pair fails, the pair is not in the system."],
          ].map(([title, text]) => (
            <li key={title} className="rounded-card border border-paper/15 p-5">
              <h3 className="font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-body text-mist">{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-14">
        <h2 className="text-h3 font-semibold">Icons on coordinated grounds</h2>
        <p className="mt-2 max-w-2xl text-sm text-mist">
          Each icon borrows a palette colour for its tile, with ink or paper chosen for contrast.
        </p>
        <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {icons.map((item) => (
            <li key={item.name}>
              <div className="swatch flex items-center gap-3 rounded-card bg-paper/10 p-3">
                <span
                  className="grid size-12 shrink-0 place-items-center rounded-control"
                  style={{ backgroundColor: item.hex, color: item.on }}
                >
                  <item.Icon className="size-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-sm font-medium">{item.name}</span>
                  <span className="block text-xs tabular-nums text-mist">{item.hex}</span>
                </span>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="on-paper mt-14 rounded-sheet bg-paper p-6 text-ink md:p-8">
        <h2 className="text-h3 font-semibold">Tokens</h2>
        <p className="mt-2 text-sm text-ink/70">The stylesheet is the source. Components use the names, not raw hex.</p>
        <ul className="mt-6 divide-y divide-ink/10">
          {swatches.map((swatch) => (
            <li key={swatch.token} className="flex flex-wrap items-center justify-between gap-3 py-3">
              <span className="flex items-center gap-3">
                <span className="size-8 rounded-lg" style={{ backgroundColor: swatch.hex }} />
                <span>
                  <span className="block text-sm font-semibold">--color-{swatch.token}</span>
                  <span className="block text-xs text-ink/60">{swatch.usage}</span>
                </span>
              </span>
              <span className="text-sm tabular-nums">{swatch.hex}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
