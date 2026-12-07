import { useEffect, useId, useRef, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { nav } from "@/data/content";
import { cn } from "@/lib/cn";

export function Header() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 8);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={cn("sticky top-0 z-40 bg-canvas", scrolled && "bar-shadow")}>
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-paper focus:px-4 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 md:px-8">
        <Link to="/" className="flex min-h-11 shrink-0 items-center rounded-lg">
          <img
            src="/logo.svg"
            alt="Ha Freelance as designer system"
            className="h-9 w-auto md:h-10"
          />
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {nav.map((item) => (
            <NavLink key={item.to} to={item.to} label={item.label} exact={item.exact} />
          ))}
        </nav>

        <button
          ref={buttonRef}
          type="button"
          className="grid size-11 place-items-center rounded-control text-paper md:hidden"
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      <div className="menu-grid md:hidden" data-open={open ? "true" : "false"}>
        <div className="min-h-0 overflow-hidden">
          <nav id={menuId} aria-label="Mobile" inert={open ? undefined : true} className="bg-night px-5 pb-5">
            {nav.map((item) => (
              <MobileLink key={item.to} to={item.to} label={item.label} exact={item.exact} />
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}

function NavLink({ to, label, exact }: { to: (typeof nav)[number]["to"]; label: string; exact: boolean }) {
  return (
    <Link
      to={to}
      activeOptions={{ exact }}
      className="relative min-h-11 px-3 py-3 text-sm text-mist transition-colors duration-200 hover:text-paper"
    >
      {({ isActive }) => (
        <>
          <span className={isActive ? "text-paper" : undefined}>{label}</span>
          <span
            className={cn(
              "absolute inset-x-3 bottom-2 h-px origin-left bg-brass transition-transform duration-200",
              isActive ? "scale-x-100" : "scale-x-0",
            )}
          />
        </>
      )}
    </Link>
  );
}

function MobileLink({
  to,
  label,
  exact,
}: {
  to: (typeof nav)[number]["to"];
  label: string;
  exact: boolean;
}) {
  return (
    <Link
      to={to}
      activeOptions={{ exact }}
      className="flex min-h-11 items-center justify-between border-t border-paper/10 text-base text-mist"
    >
      {({ isActive }) => (
        <>
          <span className={isActive ? "text-paper" : undefined}>{label}</span>
          <span className={cn("h-px w-6 bg-brass", isActive ? "opacity-100" : "opacity-0")} />
        </>
      )}
    </Link>
  );
}
