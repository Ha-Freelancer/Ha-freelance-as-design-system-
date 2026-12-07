import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { buttonClass } from "@/components/site/button";
import { Cover } from "@/components/site/cover";
import { getPost, relatedPosts } from "@/data/content";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = getPost(params.slug);
    if (!post) throw notFound();
    return post;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData ? `${loaderData.title} — Ha Freelance` : "Essay — Ha Freelance" },
      { name: "description", content: loaderData?.excerpt ?? "An essay from Ha Freelance." },
    ],
  }),
  component: ArticlePage,
});

function ArticlePage() {
  const post = Route.useLoaderData();
  const related = relatedPosts(post.slug);

  return (
    <article className="mx-auto max-w-3xl px-5 py-12 md:px-8 md:py-16">
      <Link to="/blog" search={{ q: "", category: "All", tag: "" }} className="inline-flex min-h-11 items-center gap-2 text-sm text-mist transition-colors duration-200 hover:text-paper">
        <ArrowLeft className="size-4" aria-hidden="true" />
        All posts
      </Link>

      <p className="mt-8 text-label font-semibold uppercase tracking-label text-mist">{post.category}</p>
      <h1 className="mt-3 text-4xl font-light tracking-display text-balance md:text-5xl">{post.title}</h1>
      <p className="mt-4 text-sm text-mist">
        {post.date}
        <span aria-hidden="true"> · </span>
        {post.read} read
      </p>

      <div className="mt-8 overflow-hidden rounded-sheet shadow-rest">
        <Cover id={post.cover} label={post.category} />
      </div>

      <div className="on-paper mt-6 rounded-sheet bg-paper px-6 py-8 text-ink md:px-10 md:py-12">
        {post.blocks.map((block, index) => {
          if (block.kind === "h2") {
            return (
              <h2 key={index} className="mt-10 text-h3 font-semibold first:mt-0">
                {block.text}
              </h2>
            );
          }
          if (block.kind === "p") {
            return (
              <p key={index} className="mt-4 leading-body text-ink/85 first:mt-0">
                {block.text}
              </p>
            );
          }
          if (block.kind === "note") {
            return (
              <p key={index} className="mt-8 border-l-2 border-brass pl-4 text-lg leading-body">
                {block.text}
              </p>
            );
          }
          return (
            <ol key={index} className="mt-6 space-y-5">
              {block.items.map((item, itemIndex) => (
                <li key={item.title} className="grid grid-cols-[2.5rem_1fr] gap-3">
                  <span className="pt-0.5 text-sm font-semibold tabular-nums text-canvas">
                    {String(itemIndex + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="font-semibold">{item.title}</p>
                    <p className="mt-1 text-sm leading-body text-ink/75">{item.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          );
        })}

        <div className="mt-10 flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <Link
              key={tag}
              to="/blog"
              search={{ q: "", category: "All", tag }}
              className="min-h-11 rounded-full bg-canvas/10 px-3 py-2 text-sm font-medium text-canvas"
            >
              {tag}
            </Link>
          ))}
        </div>
      </div>

      {related.length > 0 ? (
        <div className="mt-12">
          <h2 className="text-label font-semibold uppercase tracking-label text-mist">Continue</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {related.map((item) => (
              <Link
                key={item.slug}
                to="/blog/$slug"
                params={{ slug: item.slug }}
                className="surface rounded-card bg-paper p-5 text-ink"
              >
                <p className="text-xs font-semibold uppercase tracking-label text-canvas">{item.category}</p>
                <p className="mt-2 font-semibold">{item.title}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-canvas">
                  Read more
                  <ArrowRight className="size-4" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      ) : null}

      <Link to="/typography" className={buttonClass("paper", "mt-12")}>
        Open the type system
      </Link>
    </article>
  );
}
