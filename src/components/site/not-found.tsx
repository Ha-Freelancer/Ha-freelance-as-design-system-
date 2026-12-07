import { Link } from "@tanstack/react-router";
import { buttonClass } from "@/components/site/button";

export function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col justify-center px-5 py-20">
      <p className="text-label font-semibold uppercase tracking-label text-mist">404</p>
      <h1 className="mt-3 text-4xl font-light tracking-display text-paper">This page is not in the system.</h1>
      <p className="mt-4 max-w-md text-mist">The address does not match a page in Ha Freelance.</p>
      <Link to="/" className={buttonClass("paper", "mt-8 self-start")}>
        Back home
      </Link>
    </div>
  );
}
