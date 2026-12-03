import { Link } from "react-router-dom";
import { ArrowRight, PenLine } from "lucide-react";
import { blogPosts } from "../data/blog";
import { profile } from "../data/profile";
import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";
import { usePageMeta } from "../hooks/usePageMeta";

export function BlogPage() {
  usePageMeta({
    title: "Blog",
    description: `Technical notes and articles by ${profile.name}.`,
    path: "/blog",
  });

  return (
    <div className="mx-auto max-w-5xl px-6 py-16 sm:px-12 sm:py-20">
      <Reveal>
        <SectionHeading prefix="WRITING &" highlight="BLOG" />
        <p className="mx-auto -mt-8 mb-12 max-w-2xl text-center text-sm font-bold text-secondary/80 sm:text-base">
          Notes on AI &amp; Data Science coursework, Python programming, and sensor-connected
          web systems.
        </p>
      </Reveal>

      {blogPosts.length === 0 ? (
        <Reveal>
          <div className="border-[3px] border-secondary bg-white p-8 shadow-brutal sm:p-10">
            <div className="inline-flex h-12 w-12 items-center justify-center border-[3px] border-secondary bg-primary shadow-brutal-sm">
              <PenLine className="h-5 w-5 text-secondary" aria-hidden="true" />
            </div>
            <h2 className="mt-5 text-2xl font-black uppercase text-secondary">
              No published posts yet
            </h2>
            <p className="mt-2 max-w-xl text-sm font-semibold leading-relaxed text-secondary/80">
              This route is ready. Add post entries to{" "}
              <code className="border border-secondary bg-accent px-1.5 py-0.5 text-xs font-black">
                src/data/blog.js
              </code>{" "}
              whenever you publish your first article.
            </p>
            <Link
              to="/projects"
              className="mt-6 inline-flex items-center gap-2 border-2 border-secondary bg-primary px-5 py-2.5 text-xs font-black uppercase tracking-wider text-secondary shadow-brutal-sm hover:bg-secondary hover:text-primary"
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
              className="border-[3px] border-secondary bg-white p-6 shadow-brutal"
            >
              <div className="flex flex-wrap items-center gap-3 text-xs font-black uppercase text-secondary/60">
                <span>{post.date}</span>
                <span>&middot;</span>
                <span>{post.readTime}</span>
              </div>
              <h2 className="mt-2 text-xl font-black uppercase text-secondary">
                {post.title}
              </h2>
              <p className="mt-2 text-sm font-semibold text-secondary/80">{post.summary}</p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
