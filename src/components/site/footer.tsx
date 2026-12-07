import { Link } from "@tanstack/react-router";
import { nav } from "@/data/content";

export function Footer() {
  return (
    <footer className="bg-night text-paper">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.4fr_1fr] md:px-8">
        <div>
          <p className="text-sm font-semibold">Ha Freelance</p>
          <p className="mt-2 max-w-sm text-sm leading-body text-mist">
            Designer System Studio. A shared source of truth for type, colour, and shadow.
          </p>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-1">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="flex min-h-11 items-center text-sm text-mist transition-colors duration-200 hover:text-paper"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="border-t border-paper/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-5 text-xs text-mist md:flex-row md:items-center md:justify-between md:px-8">
          <p>© 2026 Ha Freelance</p>
          <p className="tabular-nums">Display 4rem · Shadow ≤ 12% · Y+</p>
        </div>
      </div>
    </footer>
  );
}
