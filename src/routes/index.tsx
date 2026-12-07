import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { buttonClass } from "@/components/site/button";
import { Cover } from "@/components/site/cover";
import { Reveal } from "@/components/site/reveal";
import { posts, studio } from "@/data/content";

export const Route = createFileRoute("/")({
  component: Home,
  head: () => ({
    meta: [
      { title: studio.title },
      {
        name: "description",
        content: studio.description,
      },
    ],
  }),
});

const contents = [
  { index: "01", title: "Typography", text: "4rem display, five weights, rem scale.", to: "/typography" },
  { index: "02", title: "Soft shadow", text: "Two layers. Black. Never past 12%.", to: "/shadows" },
  { index: "03", title: "Brand colour", text: "Indigo, paper, and one brass accent.", to: "/colours" },
  { index: "04", title: "Blog", text: "Why a system is worth maintaining.", to: "/blog" },
] as const;

const principles = [
  {
    index: "01",
    title: "One source of truth",
    text: "Buttons, colours, type, and spacing come from named tokens. Screens do not invent their own.",
  },
  {
    index: "02",
    title: "Change it once",
    text: "A shared component or token updates everywhere it is used. The product stays in step.",
  },
  {
    index: "03",
    title: "A language for the team",
    text: "Designers and developers hand off with the same names, so new people can read the system.",
  },
];

function Home() {
  const featured = posts.find((post) => post.featured) ?? posts[0];
  const others = posts.filter((post) => post.slug !== featured.slug).slice(0, 3);

  return (
    <div>
      <section className="mx-auto grid max-w-6xl items-end gap-12 px-5 pb-16 pt-12 md:px-8 md:pt-16 lg:grid-cols-[1.35fr_0.8fr] lg:pt-20">
        <div>
          <p className="text-label font-semibold uppercase tracking-label text-mist">Designer System Studio</p>
          <h1 className="hero-title mt-4 max-w-3xl text-paper">{studio.welcome}</h1>
          <p className="mt-6 max-w-xl text-lg leading-body text-mist">{studio.description}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/blog/$slug"
              params={{ slug: featured.slug }}
              className={buttonClass("paper")}
            >
              Read the essay
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link to="/typography" className={buttonClass("quiet")}>
              View typography
            </Link>
          </div>
        </div>

        <aside className="surface rounded-sheet bg-paper p-2 text-ink">
          <div className="rounded-card px-4 py-4 md:px-5">
            <p className="text-label font-semibold uppercase tracking-label text-canvas">Contents</p>
            <ul className="mt-3">
              {contents.map((item) => (
                <li key={item.to} className="border-t border-ink/10 first:border-t-0">
                  <Link to={item.to} className="group grid grid-cols-[auto_1fr_auto] items-center gap-4 py-3">
                    <span className="text-sm font-medium tabular-nums text-canvas">{item.index}</span>
                    <span>
                      <span className="block font-medium">{item.title}</span>
                      <span className="mt-0.5 block text-sm text-ink/70">{item.text}</span>
                    </span>
                    <ArrowUpRight
                      className="size-4 text-canvas transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </section>

      <section className="bg-section">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <Reveal>
            <p className="text-label font-semibold uppercase tracking-label text-mist">The practice</p>
            <h2 className="mt-3 max-w-xl text-4xl font-light tracking-display text-paper md:text-5xl">
              Consistent as it grows.
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {principles.map((item, index) => (
              <Reveal key={item.index}>
                <article className="h-full rounded-card border border-paper/10 p-6" style={{ transitionDelay: `${index * 80}ms` }}>
                  <p className="text-sm font-medium tabular-nums text-brass">{item.index}</p>
                  <h3 className="mt-4 text-h3 font-semibold text-paper">{item.title}</h3>
                  <p className="mt-3 text-sm leading-body text-mist">{item.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-label font-semibold uppercase tracking-label text-mist">From the blog</p>
              <h2 className="mt-3 text-4xl font-light tracking-display">Why the system exists</h2>
            </div>
            <Link to="/blog" search={{ q: "", category: "All", tag: "" }} className={buttonClass("quiet")}>
              All posts
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        <Link
          to="/blog/$slug"
          params={{ slug: featured.slug }}
          className="surface mt-8 grid overflow-hidden rounded-sheet bg-paper text-ink lg:grid-cols-2"
        >
          <Cover id={featured.cover} label={featured.category} />
          <div className="flex flex-col p-6 md:p-10">
            <p className="text-label font-semibold uppercase tracking-label text-canvas">{featured.category}</p>
            <h3 className="mt-3 text-3xl font-medium tracking-tight text-balance md:text-4xl">{featured.title}</h3>
            <p className="mt-4 leading-body text-ink/75">{featured.excerpt}</p>
            <p className="mt-6 text-sm text-ink/60">
              {featured.date}
              <span aria-hidden="true"> · </span>
              {featured.read} read
            </p>
            <span className="btn btn-solid mt-8 self-start">
              Read more
              <ArrowRight className="size-4" aria-hidden="true" />
            </span>
          </div>
        </Link>

        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {others.map((post) => (
            <Link
              key={post.slug}
              to="/blog/$slug"
              params={{ slug: post.slug }}
              className="surface flex flex-col overflow-hidden rounded-card bg-paper text-ink"
            >
              <Cover id={post.cover} label={post.category} />
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-h4 font-semibold">{post.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-body text-ink/70">{post.excerpt}</p>
                <p className="mt-4 text-sm font-medium text-canvas">Read more</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
