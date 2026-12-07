import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { radii, shadowRules, shadowTokens, spacingScale } from "@/data/content";
import { copyText } from "@/lib/copy";
import { cn } from "@/lib/cn";

export const Route = createFileRoute("/shadows")({
  component: ShadowsPage,
  head: () => ({
    meta: [
      { title: "Soft Shadow — Ha Freelance" },
      {
        name: "description",
        content:
          "Shadow tokens for Ha Freelance. Two black layers, a positive Y offset, opacity at or under 12 percent, and a 200ms ease hover.",
      },
    ],
  }),
});

function ShadowsPage() {
  const [copied, setCopied] = useState("");

  async function copyToken(name: string, value: string) {
    const ok = await copyText(`box-shadow: ${value};`);
    if (!ok) return;
    setCopied(name);
    window.setTimeout(() => setCopied((current) => (current === name ? "" : current)), 1600);
  }

  return (
    <div className="mx-auto max-w-6xl px-5 py-12 md:px-8 md:py-16">
      <p className="text-label font-semibold uppercase tracking-label text-mist">Design system</p>
      <h1 className="mt-3 max-w-3xl text-4xl font-light tracking-display md:text-display">Soft shadow</h1>
      <p className="mt-4 max-w-2xl text-lg leading-body text-mist">
        Depth without weight. Shadows stay black, point downward, and never pass an opacity of 12 percent. Hover doubles the blur, the offset, and the opacity.
      </p>

      <div className="mt-8 overflow-x-auto rounded-sheet bg-paper text-ink shadow-rest">
        <table className="w-full min-w-[36rem] text-left text-sm">
          <caption className="sr-only">Shadow design rules</caption>
          <thead className="border-b border-ink/15 text-xs uppercase tracking-label text-ink/60">
            <tr>
              <th className="px-4 py-3 font-semibold">Rule</th>
              <th className="px-4 py-3 font-semibold">Specification</th>
            </tr>
          </thead>
          <tbody>
            {shadowRules.map((row) => (
              <tr key={row.rule} className="border-b border-ink/10 last:border-b-0">
                <th className="px-4 py-3 font-semibold">{row.rule}</th>
                <td className="px-4 py-3 text-ink/80">{row.spec}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <section className="mt-14">
        <h2 className="text-h3 font-semibold">Rest and hover</h2>
        <p className="mt-2 max-w-2xl text-sm text-mist">
          Resting opacity is 6 percent, so doubling it lands on the ceiling. Move a pointer over the live specimens. The pair below is always visible, including on touch.
        </p>
        <div className="on-paper mt-6 grid gap-4 rounded-sheet bg-paper p-5 text-ink md:grid-cols-2 md:p-8">
          <figure className="rounded-card bg-canvas/5 p-6">
            <div className="shadow-rest grid h-36 place-items-center rounded-card bg-paper">
              <figcaption className="text-sm font-medium">Rest</figcaption>
            </div>
            <button type="button" className="mt-4 text-left text-xs text-ink/70" onClick={() => copyToken("rest", shadowTokens.rest)}>
              <span className="block font-semibold text-ink">
                {copied === "rest" ? "Copied" : "Copy resting shadow"}
              </span>
              <span className="mt-1 block break-all tabular-nums">{shadowTokens.rest}</span>
            </button>
          </figure>
          <figure className="rounded-card bg-canvas/5 p-6">
            <div className="shadow-lift grid h-36 place-items-center rounded-card bg-paper">
              <figcaption className="text-sm font-medium">Hover</figcaption>
            </div>
            <button type="button" className="mt-4 text-left text-xs text-ink/70" onClick={() => copyToken("lift", shadowTokens.lift)}>
              <span className="block font-semibold text-ink">
                {copied === "lift" ? "Copied" : "Copy hover shadow"}
              </span>
              <span className="mt-1 block break-all tabular-nums">{shadowTokens.lift}</span>
            </button>
          </figure>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-h3 font-semibold">On the components</h2>
        <p className="mt-2 text-sm text-mist">Hover a card, a button, the sample bar, or a field. Shadow and transform ease over 200ms.</p>
        <div className="on-paper mt-6 grid gap-4 rounded-sheet bg-paper p-5 text-ink md:p-8">
          <div className="surface rounded-card bg-paper p-5">
            <p className="text-sm font-semibold">Card</p>
            <p className="mt-2 text-sm leading-body text-ink/70">
              Two layers only. The card rises 2px; the shadow offset stays positive on Y.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button type="button" className="btn btn-solid">
              Primary button
            </button>
            <button type="button" className="btn btn-paper">
              Paper button
            </button>
          </div>

          <div className="surface flex items-center justify-between rounded-card bg-canvas px-4 py-3 text-paper" role="group" aria-label="Navigation specimen">
            <span className="text-sm font-semibold">Ha</span>
            <span className="text-sm text-mist">Navigation</span>
          </div>

          <form
            className="grid gap-3 sm:grid-cols-[1fr_auto]"
            onSubmit={(event) => event.preventDefault()}
          >
            <div>
              <label htmlFor="shadow-name" className="text-label font-semibold uppercase tracking-label text-ink/60">
                Name
              </label>
              <input id="shadow-name" className="field mt-2" placeholder="A quiet field" />
            </div>
            <button type="submit" className="btn btn-solid self-end">
              Save
            </button>
          </form>
        </div>
      </section>

      <section className="mt-14 grid gap-10 lg:grid-cols-2">
        <div>
          <h2 className="text-h3 font-semibold">Radius</h2>
          <p className="mt-2 text-sm text-mist">Nested corners stay concentric: outer radius equals inner radius plus the padding.</p>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {radii.map((item) => (
              <div key={item.name} className="rounded-card bg-paper p-3 text-ink shadow-rest">
                <div className={cn("h-16 bg-canvas/15", item.className)} />
                <p className="mt-3 text-sm font-semibold">{item.name}</p>
                <p className="text-xs tabular-nums text-ink/60">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h2 className="text-h3 font-semibold">Spacing</h2>
          <p className="mt-2 text-sm text-mist">A 4px base. Layout uses this scale and nothing between the steps.</p>
          <ul className="mt-6 space-y-3">
            {spacingScale.map((step) => (
              <li key={step.name} className="grid grid-cols-[4.5rem_1fr] items-center gap-3">
                <span className="text-sm tabular-nums text-mist">
                  {step.px}px
                </span>
                <span className="h-2 rounded-full bg-paper" style={{ width: `${Number(step.px) / 4}rem` }} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <p className="mt-10 flex items-center gap-2 text-sm text-mist" aria-live="polite">
        {copied ? (
          <>
            <Check className="size-4 text-brass" aria-hidden="true" />
            Shadow token copied.
          </>
        ) : (
          "Select a token to copy the declaration."
        )}
      </p>
    </div>
  );
}
