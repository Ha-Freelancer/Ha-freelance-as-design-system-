import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { buttonClass } from "@/components/site/button";
import { typeRoles, weights } from "@/data/content";
import { cn } from "@/lib/cn";

export const Route = createFileRoute("/typography")({
  component: TypographyPage,
  head: () => ({
    meta: [
      { title: "Typography — Ha Freelance" },
      {
        name: "description",
        content:
          "Typography for Ha Freelance: IBM Plex Sans and Apple system type, weights from Light to Bold, and a display size of 4rem / 64px.",
      },
    ],
  }),
});

function TypographyPage() {
  const [family, setFamily] = useState<"google" | "system">("google");
  const [weight, setWeight] = useState(300);
  const [roleIndex, setRoleIndex] = useState(0);
  const role = typeRoles[roleIndex];

  return (
    <div className="mx-auto max-w-6xl px-5 py-12 md:px-8 md:py-16">
      <p className="text-label font-semibold uppercase tracking-label text-mist">Design system</p>
      <h1 className="mt-3 max-w-3xl text-4xl font-light tracking-display md:text-display">Typography</h1>
      <p className="mt-4 max-w-2xl text-lg leading-body text-mist">
        A scale inspired by Apple system type and set in a Google font, so the studio looks the same on every device. The display title is 64px — 4rem when the root is 16px.
      </p>

      <section className="on-paper mt-10 rounded-sheet bg-paper p-5 text-ink md:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-label font-semibold uppercase tracking-label text-canvas">Live preview</p>
            <p className="mt-2 text-sm text-ink/70">
              {role.role} · {role.px}px · {role.rem}rem · line-height {role.line} · tracking {role.tracking}
            </p>
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Type family">
            <button
              type="button"
              aria-pressed={family === "google"}
              className={cn("min-h-11 rounded-full px-4 text-sm", family === "google" ? "bg-canvas text-paper" : "bg-canvas/10 text-ink")}
              onClick={() => setFamily("google")}
            >
              Google · IBM Plex Sans
            </button>
            <button
              type="button"
              aria-pressed={family === "system"}
              className={cn(
                "min-h-11 rounded-full px-4 text-sm",
                family === "system" ? "bg-canvas text-paper" : "bg-canvas/10 text-ink",
              )}
              onClick={() => setFamily("system")}
            >
              Apple system
            </button>
          </div>
        </div>

        <div
          className={cn(
            "mt-8 border-y border-ink/10 py-8 transition-[font-weight,letter-spacing,font-size] duration-200",
            family === "google" ? "font-sans" : "font-system",
            role.role === "Label" && "uppercase",
          )}
          style={{
            fontWeight: weight,
            fontSize: role.cssSize,
            lineHeight: role.line,
            letterSpacing: role.tracking,
          }}
        >
          {role.role === "Button" ? (
            <span className={buttonClass("solid")}>{role.sample}</span>
          ) : (
            role.sample
          )}
        </div>

        <div className="mt-6" role="group" aria-label="Weight">
          <p className="text-xs font-semibold uppercase tracking-label text-ink/50">Weight</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {weights.map((item) => (
              <button
                key={item.label}
                type="button"
                aria-pressed={weight === item.value}
                onClick={() => setWeight(item.value)}
                className={cn(
                  "min-h-11 rounded-full px-4 text-sm",
                  weight === item.value ? "bg-ink text-paper" : "bg-canvas/10 text-ink",
                )}
              >
                {item.label}
                <span className="ml-2 tabular-nums opacity-70">{item.value}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6" role="group" aria-label="Role">
          <p className="text-xs font-semibold uppercase tracking-label text-ink/50">Role</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {typeRoles.map((item, index) => (
              <button
                key={item.role}
                type="button"
                aria-pressed={roleIndex === index}
                onClick={() => {
                  setRoleIndex(index);
                  setWeight(item.cssWeight);
                }}
                className={cn(
                  "min-h-11 rounded-full px-3 text-sm",
                  roleIndex === index ? "bg-brass text-ink" : "bg-canvas/10 text-ink",
                )}
              >
                {item.role}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-h3 font-semibold">Display, locked</h2>
        <p className="mt-2 max-w-2xl text-mist">
          This specimen does not scale down. It is the required display size: 64px, equal to 4rem.
        </p>
        <div className="on-paper mt-6 overflow-hidden rounded-sheet bg-paper px-5 py-8 text-ink md:px-8">
          <p className="display-lock">Welcome to Ha Freelance</p>
          <p className="mt-4 text-sm tabular-nums text-ink/60">font-size: 4rem / 64px · weight 300 · line-height 1.05 · letter-spacing -0.03em</p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-h3 font-semibold">Roles in use</h2>
        <div className="on-paper mt-6 space-y-8 rounded-sheet bg-paper p-6 text-ink md:p-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-label text-ink/50">Headings</p>
            <p className="mt-3 text-5xl font-semibold tracking-tight">Heading one</p>
            <p className="mt-3 text-4xl font-semibold tracking-tight">Heading two</p>
            <p className="mt-3 text-h3 font-semibold">Heading three</p>
            <p className="mt-3 text-h4 font-semibold">Heading four</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-label text-ink/50">Paragraph</p>
            <p className="mt-3 max-w-2xl text-lg leading-relaxed">
              A design system helps a digital product remain consistent as it grows.
            </p>
            <p className="mt-3 max-w-2xl leading-body text-ink/80">
              Without one, designers and developers often recreate the same buttons, colours, typography, and spacing differently. Tokens and a shared scale stop that drift.
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-label text-ink/50">Caption, label, button</p>
            <p className="mt-3 text-xs font-medium tracking-wide text-ink/70">Caption · 12px · 0.75rem</p>
            <p className="mt-3 text-label font-semibold uppercase tracking-label text-canvas">Label</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <button type="button" className="btn btn-solid">
                Primary button
              </button>
              <button type="button" className="btn btn-quiet">
                Quiet button
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-h3 font-semibold">Specification</h2>
        <p className="mt-2 text-sm text-mist md:hidden">Swipe the table to see every column.</p>
        <div className="mt-4 overflow-x-auto rounded-sheet bg-paper text-ink shadow-rest">
          <table className="w-full min-w-[52rem] text-left text-sm">
            <caption className="sr-only">Typography scale for Ha Freelance</caption>
            <thead className="border-b border-ink/15 text-xs uppercase tracking-label text-ink/60">
              <tr>
                <th className="px-4 py-3 font-semibold">Style</th>
                <th className="px-4 py-3 font-semibold">Family</th>
                <th className="px-4 py-3 font-semibold">Weight</th>
                <th className="px-4 py-3 font-semibold">px</th>
                <th className="px-4 py-3 font-semibold">rem</th>
                <th className="px-4 py-3 font-semibold">Line height</th>
                <th className="px-4 py-3 font-semibold">Tracking</th>
                <th className="px-4 py-3 font-semibold">Example</th>
              </tr>
            </thead>
            <tbody>
              {typeRoles.map((row) => (
                <tr key={row.role} className="border-b border-ink/10 last:border-b-0">
                  <th className="px-4 py-3 font-semibold">{row.role}</th>
                  <td className="px-4 py-3 text-ink/75">{row.family}</td>
                  <td className="px-4 py-3 tabular-nums">{row.weight}</td>
                  <td className="px-4 py-3 tabular-nums">{row.px}</td>
                  <td className="px-4 py-3 tabular-nums">{row.rem}</td>
                  <td className="px-4 py-3 tabular-nums">{row.line}</td>
                  <td className="px-4 py-3 tabular-nums">{row.tracking}</td>
                  <td className="px-4 py-3">
                    <span
                      className={row.role === "Label" ? "uppercase" : undefined}
                      style={{
                        fontWeight: row.cssWeight,
                        fontSize: `min(${row.cssSize}, 1.5rem)`,
                        letterSpacing: row.tracking,
                      }}
                    >
                      {row.sample}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
