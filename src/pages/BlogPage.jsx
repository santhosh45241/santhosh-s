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
    <div className="mx-auto max-w-[1120px] px-5 py-16 sm:px-8 sm:py-20">
      <Reveal>
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
          Writing
        </p>
        <h1 className="mt-3 font-display text-3xl font-bold text-ink sm:text-5xl">
          Blog
        </h1>
        <p className="mt-4 max-w-2xl text-base text-ink-muted">
          Notes on AI &amp; Data Science coursework, Python programming, and building
          web-connected systems.
        </p>
      </Reveal>

      <div className="mt-10">
        {blogPosts.length === 0 ? (
          <Reveal>
            <div className="rounded-md border border-border bg-surface p-8 sm:p-10">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-sm bg-accent-soft text-accent">
                <PenLine className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-display text-xl font-bold text-ink">
                No published posts yet
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-muted">
                This page is wired and ready. Add post objects to{" "}
                <code className="rounded bg-surface-muted px-1.5 py-0.5 text-xs text-ink">
                  src/data/blog.js
                </code>{" "}
                when you publish your first article.
              </p>
              <Link
                to="/projects"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-hover"
              >
                Read project case studies instead
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        ) : (
          <div className="grid gap-5">
            {blogPosts.map((post) => (
              <article
                key={post.slug}
                className="rounded-md border border-border bg-surface p-6"
              >
                <div className="flex flex-wrap items-center gap-3 text-xs text-ink-subtle">
                  <span>{post.date}</span>
                  <span>&middot;</span>
                  <span>{post.readTime}</span>
                </div>
                <h2 className="mt-2 font-display text-xl font-bold text-ink">
                  {post.title}
                </h2>
                <p className="mt-2 text-sm text-ink-muted">{post.summary}</p>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
