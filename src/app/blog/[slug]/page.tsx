import { getBlogPosts, getPost } from "@/data/blog";
import { DATA } from "@/data/resume";
import { formatDate } from "@/lib/utils";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import BlurFade from "@/components/magicui/blur-fade";

export async function generateStaticParams() {
  const posts = await getBlogPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);

  const {
    title,
    publishedAt: publishedTime,
    summary: description,
    updatedAt: modifiedTime,
    image,
  } = post.metadata;
  const ogImage = `${DATA.url}${image ?? "/social-preview.png"}`;

  return {
    title,
    description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title,
      description,
      type: "article",
      publishedTime,
      modifiedTime: modifiedTime ?? publishedTime,
      authors: [DATA.url],
      url: `${DATA.url}/blog/${post.slug}`,
      images: [
        {
          url: ogImage,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

export default async function Blog({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  const post = await getPost(slug);

  if (!post) {
    notFound();
  }

  const BLUR_FADE_DELAY = 0.04;
  const relatedSlugs: string[] = Array.isArray(post.metadata.related) ? post.metadata.related : [];
  const allPosts = await getBlogPosts();
  const related = relatedSlugs
    .map((relatedSlug: string) => allPosts.find((candidate) => candidate.slug === relatedSlug))
    .filter((candidate: (typeof allPosts)[number] | undefined): candidate is (typeof allPosts)[number] => Boolean(candidate));

  return (
    <section id="blog" className="mb-8">
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.metadata.title,
            datePublished: post.metadata.publishedAt,
            dateModified: post.metadata.updatedAt ?? post.metadata.publishedAt,
            description: post.metadata.summary,
            image: `${DATA.url}${post.metadata.image ?? "/social-preview.png"}`,
            url: `${DATA.url}/blog/${post.slug}`,
            mainEntityOfPage: `${DATA.url}/blog/${post.slug}`,
            author: {
              "@type": "Person",
              name: DATA.name,
              url: DATA.url,
            },
          }),
        }}
      />
      <BlurFade delay={BLUR_FADE_DELAY}>
        <h1 className="title font-bold text-4xl tracking-tight max-w-[650px]">
          {post.metadata.title}
        </h1>
      </BlurFade>
      <div className="flex justify-between items-center mt-2 mb-8 text-sm max-w-[650px]">
        <BlurFade delay={BLUR_FADE_DELAY + 0.04}>
          <div className="space-y-1 text-sm text-neutral-600 dark:text-neutral-400">
            <p>By <Link href="/" className="font-medium underline underline-offset-2">{DATA.name}</Link></p>
            <p>Published <time dateTime={post.metadata.publishedAt}>{formatDate(post.metadata.publishedAt)}</time>{post.metadata.updatedAt && post.metadata.updatedAt !== post.metadata.publishedAt && <> · Updated <time dateTime={post.metadata.updatedAt}>{formatDate(post.metadata.updatedAt)}</time></>}</p>
          </div>
        </BlurFade>
      </div>
      <BlurFade delay={BLUR_FADE_DELAY + 0.08}>
        <article
          className="prose dark:prose-invert"
          dangerouslySetInnerHTML={{ __html: post.source }}
        ></article>
      </BlurFade>
      <nav aria-label="Related writing" className="mt-10 space-y-3 border-t pt-5">
        <h2 className="text-xl font-bold">Related writing</h2>
        <ul className="space-y-2 text-sm">
          {related.map((other) => (
            <li key={other.slug}><Link className="underline" href={`/blog/${other.slug}`}>{other.metadata.title}</Link></li>
          ))}
        </ul>
      </nav>
    </section>
  );
}
