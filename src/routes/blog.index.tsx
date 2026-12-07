import { createFileRoute, Link, stripSearchParams, useNavigate } from "@tanstack/react-router";
import { Search, X } from "lucide-react";
import { Cover } from "@/components/site/cover";
import { categories, postHaystack, posts, type Category } from "@/data/content";

type BlogSearch = {
  q: string;
  category: Category;
  tag: string;
};

const defaultSearch = {
  q: "",
  category: "All" as Category,
  tag: "",
};

export const Route = createFileRoute("/blog/")({
  validateSearch: (search: Record<string, unknown>): BlogSearch => {
    const category = categories.find((item) => item === search.category) ?? "All";
    return {
      q: typeof search.q === "string" ? search.q : "",
      category,
      tag: typeof search.tag === "string" ? search.tag : "",
    };
  },
  search: {
    middlewares: [stripSearchParams(defaultSearch)],
  },
  component: BlogIndex,
  head: () => ({
    meta: [
      { title: "Blog — Ha Freelance" },
      {
        name: "description",
        content:
          "Essays from Ha Freelance on design systems, typography, shadow, colour, and handoff.",
      },
    ],
  }),
});

function BlogIndex() {
  const search = Route.useSearch();
  const navigate = useNavigate({ from: "/blog/" });
  const tags = [...new Set(posts.flatMap((post) => post.tags))];
  const query = search.q.trim().toLowerCase();
  const results = posts.filter((post) => {
    const matchesQuery = !query || postHaystack(post).includes(query);
    const matchesCategory = search.category === "All" || post.category === search.category;
    const matchesTag = !search.tag || post.tags.includes(search.tag);
    return matchesQuery && matchesCategory && matchesTag;
  });
  const featured = results.find((post) => post.featured);
  const rest = featured ? results.filter((post) => post.slug !== featured.slug) : results;
  const filtering = Boolean(search.q || search.tag || search.category !== "All");

  function update(partial: Partial<BlogSearch>) {
    void navigate({
      search: (previous) => ({ ...previous, ...partial }),
      replace: true,
    });
  }

  return (
    <div className="mx-auto max-w-6xl px-5 py-12 md:px-8 md:py-16">
      <p className="text-label font-semibold uppercase tracking-label text-mist">From the studio</p>
      <h1 className="mt-3 max-w-3xl text-4xl font-light tracking-display md:text-5xl">Blog</h1>
      <p className="mt-4 max-w-2xl text-lg leading-body text-mist">
        Notes on why a design system exists, and how type, shadow, and colour stay shared.
      </p>

      <form
        className="mt-8"
        role="search"
        onSubmit={(event) => event.preventDefault()}
      >
        <label htmlFor="blog-search" className="sr-only">
          Search essays
        </label>
        <div className="relative max-w-xl">
          <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-ink/50" aria-hidden="true" />
          <input
            id="blog-search"
            className="field field-search pr-12"
            type="search"
            value={search.q}
            placeholder="Search essays, tags, or benefits"
            onChange={(event) => update({ q: event.target.value })}
          />
          {search.q ? (
            <button
              type="button"
              className="absolute top-1/2 right-1 grid size-11 -translate-y-1/2 place-items-center rounded-full text-ink"
              onClick={() => update({ q: "" })}
            >
              <span className="sr-only">Clear search</span>
              <X className="size-4" />
            </button>
          ) : null}
        </div>
      </form>

      <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Categories">
        {categories.map((category) => {
          const active = search.category === category;
          return (
            <button
              key={category}
              type="button"
              aria-pressed={active}
              onClick={() => update({ category })}
              className={
                active
                  ? "min-h-11 rounded-full bg-paper px-4 text-sm font-medium text-ink shadow-rest"
                  : "min-h-11 rounded-full px-4 text-sm text-mist transition-colors duration-200 hover:text-paper"
              }
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Tags">
        {tags.map((tag) => {
          const active = search.tag === tag;
          return (
            <button
              key={tag}
              type="button"
              aria-pressed={active}
              onClick={() => update({ tag: active ? "" : tag })}
              className={
                active
                  ? "min-h-11 rounded-full bg-brass px-3 text-sm font-medium text-ink"
                  : "min-h-11 rounded-full bg-paper/10 px-3 text-sm text-paper transition-colors duration-200 hover:bg-paper/15"
              }
            >
              {tag}
            </button>
          );
        })}
      </div>

      <p className="mt-8 text-sm text-mist" aria-live="polite">
        {results.length === 0
          ? "No essays match."
          : `${results.length} ${results.length === 1 ? "essay" : "essays"}`}
      </p>

      {results.length === 0 ? (
        <div className="on-paper mt-4 rounded-sheet bg-paper px-6 py-14 text-center text-ink">
          <p className="text-2xl font-medium">Nothing under that filter.</p>
          <p className="mt-2 text-sm text-ink/70">Try another word, or clear the search.</p>
          {filtering ? (
            <button type="button" className="btn btn-solid mt-6" onClick={() => update({ q: "", category: "All", tag: "" })}>
              Clear filters
            </button>
          ) : null}
        </div>
      ) : null}

      {featured ? (
        <Link
          to="/blog/$slug"
          params={{ slug: featured.slug }}
          className="surface mt-4 grid overflow-hidden rounded-sheet bg-paper text-ink lg:grid-cols-[1.1fr_0.9fr]"
        >
          <Cover id={featured.cover} label="Featured" />
          <div className="p-6 md:p-10">
            <p className="text-label font-semibold uppercase tracking-label text-canvas">{featured.category}</p>
            <h2 className="mt-3 text-3xl font-medium tracking-tight md:text-4xl">{featured.title}</h2>
            <p className="mt-4 leading-body text-ink/75">{featured.excerpt}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {featured.tags.map((tag) => (
                <span key={tag} className="rounded-full bg-canvas/10 px-2.5 py-1 text-xs font-medium text-canvas">
                  {tag}
                </span>
              ))}
            </div>
            <p className="mt-6 text-sm text-ink/60">
              {featured.date} · {featured.read} read
            </p>
            <span className="mt-6 inline-block text-sm font-medium text-canvas">Read more</span>
          </div>
        </Link>
      ) : null}

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {rest.map((post) => (
          <Link
            key={post.slug}
            to="/blog/$slug"
            params={{ slug: post.slug }}
            className="surface flex flex-col overflow-hidden rounded-card bg-paper text-ink"
          >
            <Cover id={post.cover} label={post.category} />
            <div className="flex flex-1 flex-col p-5">
              <p className="text-xs font-semibold uppercase tracking-label text-canvas">{post.category}</p>
              <h2 className="mt-2 text-h4 font-semibold">{post.title}</h2>
              <p className="mt-2 flex-1 text-sm leading-body text-ink/70">{post.excerpt}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {post.tags.map((tag) => (
                  <span key={tag} className="rounded-full bg-canvas/10 px-2 py-0.5 text-xs text-canvas">
                    {tag}
                  </span>
                ))}
              </div>
              <p className="mt-4 text-sm font-medium text-canvas">Read more</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
