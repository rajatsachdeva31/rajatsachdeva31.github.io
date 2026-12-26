import { getBlogPosts } from "@/data/blog";
import { formatDate, readingTime } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

const description = "Notes on building software, SaaS, and a career in tech.";

export const metadata = {
  title: "Blog",
  alternates: { canonical: "/blog" },
  openGraph: { title: "Blog | Rajat Sachdeva", description, url: "/blog", images: ["/social-preview.png"] },
  description,
};

const categories: Record<string, string> = {
  "best-interview-copilot": "Career",
  "hello-world": "Career",
  "how-i-build-and-grow-saas-products-while-working-full-time": "Building SaaS",
  "how-to-use-an-ai-interview-copilot-without-sounding-robotic": "Career",
  "my-job-search-journey-in-canada": "Career",
  "the-future-of-ai-apps-wont-be-one-model-doing-everything": "Engineering",
  "the-hardest-part-of-building-multiple-products-isnt-writing-code": "Building SaaS",
  "what-500-applications-taught-me-about-the-canadian-job-market": "Career",
  "why-i-built-coprep-ai": "Building SaaS",
};

export default async function BlogPage() {
  const posts = (await getBlogPosts()).sort((a, b) =>
    b.metadata.publishedAt.localeCompare(a.metadata.publishedAt)
  );

  return (
    <main className="space-y-8 pb-20 sm:space-y-10">
      <header className="space-y-3">
        <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">Writing</h1>
        <p className="max-w-md text-base leading-relaxed text-muted-foreground">{description}</p>
      </header>
      <section aria-label="All articles">
        <div className="flex items-center justify-between gap-3 border-b pb-3">
          <h2 className="text-sm font-semibold">All articles</h2>
          <span className="text-xs text-muted-foreground">{posts.length} posts</span>
        </div>
        <ul className="divide-y">
          {posts.map((post) => (
            <li key={post.slug}>
              <article>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group -mx-3 block rounded-md px-3 py-5 transition-colors hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring sm:py-6"
                >
                  <div className="mb-2 flex flex-wrap items-center gap-x-2 gap-y-1.5 text-xs text-muted-foreground">
                    {categories[post.slug] && (
                      <span className="rounded-full border border-[#444] bg-black px-2 py-0.5 font-medium text-white">{categories[post.slug]}</span>
                    )}
                    <time dateTime={post.metadata.publishedAt}>{formatDate(post.metadata.publishedAt)}</time>
                    <span aria-hidden="true">·</span>
                    <span>{readingTime(post.source)} min read</span>
                  </div>
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-lg font-semibold leading-snug tracking-tight group-hover:underline group-hover:underline-offset-4 sm:text-xl">{post.metadata.title}</h3>
                    <ArrowUpRight className="mt-1 size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-foreground" aria-hidden="true" />
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{post.metadata.summary}</p>
                </Link>
              </article>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
