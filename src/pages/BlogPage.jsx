import { Link } from "react-router-dom";
import { ArrowRight, PenLine } from "lucide-react";
import { blogPosts } from "../data/blog";
import { profile } from "../data/profile";
import { Reveal } from "../components/Reveal";
import { usePageMeta } from "../hooks/usePageMeta";

export function BlogPage() {
  usePageMeta({
    title: "Blog",
    description: `Technical notes and articles by ${profile.name}.`,
    path: "/blog",
  });

  return (
    <div className="mx-auto max-w-6xl px-6 py-16 sm:px-8 sm:py-24">
      <Reveal>
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-mocha">
          Writing
        </p>
        <h1 className="mt-2 font-display text-4xl font-semibold text-charcoal sm:text-5xl">
          Blog
        </h1>
        <p className="mt-4 max-w-2xl text-base text-taupe">
          Notes on AI &amp; Data Science coursework, Python programming, and sensor-connected
          web systems.
        </p>
      </Reveal>

      <div className="mt-12">
        {blogPosts.length === 0 ? (
          <Reveal>
            <div className="rounded-2xl border border-edge bg-surface p-8 shadow-soft sm:p-10">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-sand/50 text-mocha">
                <PenLine className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-5 font-display text-2xl font-semibold text-charcoal">
                No published posts yet
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-taupe">
                This page is ready for your future writing. Add post objects to{" "}
                <code className="rounded bg-beige px-1.5 py-0.5 text-xs text-charcoal">
                  src/data/blog.js
                </code>{" "}
                when you publish your first article.
              </p>
              <Link
                to="/projects"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-mocha px-5 py-2.5 text-sm font-medium text-white shadow-soft transition-colors hover:bg-mocha-hover"
              >
                Read Project Case Studies
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        ) : (
          <div className="grid gap-6">
            {blogPosts.map((post) => (
              <article
                key={post.slug}
                className="rounded-2xl border border-edge bg-surface p-7 shadow-soft"
              >
                <div className="flex flex-wrap items-center gap-3 text-xs text-mocha">
                  <span>{post.date}</span>
                  <span>&middot;</span>
                  <span>{post.readTime}</span>
                </div>
                <h2 className="mt-2 font-display text-2xl font-semibold text-charcoal">
                  {post.title}
                </h2>
                <p className="mt-2 text-sm text-taupe">{post.summary}</p>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
