import { cn } from "@/lib/cn";
import type { CoverId } from "@/data/content";

const shell: Record<CoverId, string> = {
  system: "bg-section text-paper",
  tokens: "bg-paper text-ink",
  shadow: "bg-paper text-ink",
  type: "bg-night text-paper",
  colour: "bg-paper text-ink",
  handoff: "bg-section text-paper",
};

export function Cover({ id, label }: { id: CoverId; label?: string }) {
  return (
    <div className={cn("relative min-h-52 overflow-hidden", shell[id])} aria-hidden="true">
      <p className="absolute left-5 top-5 z-10 text-label font-semibold uppercase tracking-label">
        <span className={cn(id === "colour" && "rounded-full bg-paper px-2.5 py-1 text-ink")}>{label ?? id}</span>
      </p>
      {id === "system" ? <SystemArt /> : null}
      {id === "tokens" ? <TokenArt /> : null}
      {id === "shadow" ? <ShadowArt /> : null}
      {id === "type" ? <TypeArt /> : null}
      {id === "colour" ? <ColourArt /> : null}
      {id === "handoff" ? <HandoffArt /> : null}
    </div>
  );
}

function SystemArt() {
  return (
    <>
      <p className="pointer-events-none absolute -right-2 bottom-[-1.5rem] font-light leading-none tracking-display text-paper/15 text-9xl">
        DS
      </p>
      <div className="absolute bottom-6 left-5 right-16 flex flex-col gap-2">
        <span className="h-2.5 w-4/5 rounded-full bg-paper" />
        <span className="h-2.5 w-2/5 rounded-full bg-brass" />
        <span className="h-2.5 w-3/5 rounded-full bg-paper/50" />
      </div>
    </>
  );
}

function TokenArt() {
  const chips = [
    { name: "Canvas", className: "bg-canvas" },
    { name: "Section", className: "bg-section" },
    { name: "Paper", className: "bg-mist" },
    { name: "Brass", className: "bg-brass" },
  ];
  return (
    <div className="absolute inset-x-5 bottom-5 grid grid-cols-4 gap-2">
      {chips.map((chip) => (
        <div key={chip.name} className={cn("h-16 rounded-lg", chip.className)} />
      ))}
    </div>
  );
}

function ShadowArt() {
  return (
    <div className="absolute inset-0 grid place-items-center">
      <div className="relative h-24 w-40">
        <span className="absolute left-6 top-2 h-16 w-28 rounded-lg bg-mist shadow-rest" />
        <span className="absolute left-3 top-5 h-16 w-28 rounded-lg bg-paper shadow-rest" />
        <span className="shadow-lift absolute left-0 top-8 grid h-16 w-28 place-items-center rounded-lg bg-paper text-label font-semibold uppercase tracking-label text-canvas">
          Y+
        </span>
      </div>
    </div>
  );
}

function TypeArt() {
  return (
    <div className="absolute inset-0 flex flex-col justify-end p-5">
      <p className="font-light leading-none tracking-display text-7xl text-paper">Aa</p>
      <p className="mt-3 text-sm tabular-nums text-brass">4.00 rem · 64 px</p>
    </div>
  );
}

function ColourArt() {
  const bands = ["bg-canvas", "bg-section", "bg-brass", "bg-night"];
  return (
    <div className="absolute inset-0 flex">
      {bands.map((band) => (
        <span key={band} className={cn("h-full flex-1", band)} />
      ))}
    </div>
  );
}

function HandoffArt() {
  return (
    <div className="absolute inset-0 grid place-items-center">
      <div className="relative h-28 w-44">
        <span className="absolute left-2 top-2 size-24 rounded-full bg-paper/90" />
        <span className="absolute right-2 top-2 size-24 rounded-full bg-brass/90" />
      </div>
    </div>
  );
}
