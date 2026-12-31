import Link from "next/link";
import { blogPostsSorted } from "@/content/blog";

const featuredSlugs = [
  "scale-to-zero-without-losing-work",
  "go-load-balancer-failure-handling",
  "netpulse-incident-noise-reduction",
];

export default function BlogPreview() {
  const latest = blogPostsSorted.filter((post) => featuredSlugs.includes(post.slug));

  return (
    <section id="blog-preview" className="border-t border-neutral-900 bg-black py-20">
      <div className="container mx-auto px-6">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold text-white">
              Engineering Writing
            </h2>
            <p className="mt-3 max-w-3xl text-sm text-neutral-300">
              How I approached specific design problems, and the tradeoffs I accepted.
            </p>
          </div>
          <Link
            href="/blog"
            className="rounded border border-emerald-500/40 px-3 py-2 text-xs uppercase tracking-widest text-emerald-300 transition hover:border-emerald-300 hover:text-emerald-200"
          >
            View All Posts
          </Link>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {latest.map((post) => (
            <article
              key={post.slug}
              className="rounded-xl border border-neutral-800 bg-neutral-950 p-5 font-mono"
            >
              <div className="text-[10px] uppercase tracking-widest text-neutral-500">
                {post.publishedAt} · {post.readTimeMinutes} min
              </div>
              <h3 className="mt-2 text-lg font-bold text-neutral-100">{post.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-300">{post.summary}</p>

              <div className="mt-4">
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex rounded border border-neutral-700 px-3 py-2 text-xs uppercase tracking-widest text-neutral-300 transition hover:border-emerald-500/60 hover:text-emerald-200"
                >
                  Read Post
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
