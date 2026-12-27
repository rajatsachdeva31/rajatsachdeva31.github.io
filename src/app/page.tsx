import { HackathonCard } from "@/components/hackathon-card";
import { ProjectCard } from "@/components/project-card";
import { ResumeCard } from "@/components/resume-card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { DATA } from "@/data/resume";
import { getBlogPosts } from "@/data/blog";
import { cn, formatDate, readingTime } from "@/lib/utils";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export const metadata = {
  alternates: { canonical: "/" },
};

const featuredProducts = [
  {
    title: "CoPrep AI",
    status: "Live",
    description: "An AI-powered interview preparation platform with realistic mock interviews and personalized feedback.",
    technologies: ["AI", "Next.js", "NestJS"],
    imageWidth: 1200, imageHeight: 630,
  },
  {
    title: "Solovio",
    status: "Pre-launch",
    description: "Instagram conversation automation designed to help creators connect with their audiences.",
    technologies: ["Next.js", "NestJS", "Automation"],
    imageWidth: 1200, imageHeight: 675,
  },
  {
    title: "NeatSave",
    status: "Live",
    description: "A fast, multilingual web tool for saving supported public media you have permission to download.",
    technologies: ["Next.js", "TypeScript", "Cloudflare"],
    imageWidth: 1200, imageHeight: 630,
  },
] as const;

const expertise = [
  "Full-stack web development",
  "AI & LLM applications",
  "Real-time systems",
  "Cloud infrastructure",
  "API & database design",
  "Product development",
];

const featuredNames = new Set<string>(featuredProducts.map((item) => item.title));
const sectionTitle = "text-2xl font-semibold tracking-tight";
const disclosure = "flex cursor-pointer list-none items-center justify-between gap-3 rounded-md p-4 text-sm font-medium transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden";
const textLink = "inline-flex min-h-11 items-center gap-1 rounded-sm text-sm font-medium underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

export default async function Page() {
  const posts = (await getBlogPosts()).sort((a,b) => b.metadata.publishedAt.localeCompare(a.metadata.publishedAt)).slice(0,3);
  const olderProjects = DATA.projects.filter((project) => !featuredNames.has(project.title));

  return (
    <main id="portfolio-home" className="flex min-h-[100dvh] flex-col gap-12 pb-20 sm:gap-16">
      <section id="hero" aria-labelledby="hero-heading" className="space-y-5">
        <div className="flex items-start justify-between gap-3 sm:gap-6">
          <div className="min-w-0 flex-1 space-y-3">
            <h1 id="hero-heading" className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              Hi, I&apos;m Rajat <span aria-hidden="true">👋</span>
            </h1>
            <p className="text-lg font-semibold leading-snug tracking-tight sm:text-xl">
              Software Engineer &amp; Product Builder
            </p>
            <p className="max-w-md text-base leading-relaxed text-muted-foreground">
              I build AI-powered products and share what I learn along the way.
            </p>
          </div>
          <Avatar className="size-20 shrink-0 border sm:size-28">
            <AvatarImage alt={DATA.name} src={DATA.avatarUrl} />
            <AvatarFallback>{DATA.initials}</AvatarFallback>
          </Avatar>
        </div>
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <Link href="#projects" className={cn(buttonVariants(), "min-h-11")}>Explore my work</Link>
          <Link href="/blog" className={cn(buttonVariants({ variant: "outline" }), "min-h-11")}>Read my blog</Link>
        </div>
        <p id="about" className="border-l-2 pl-3 text-sm leading-relaxed text-muted-foreground">
          Based in Toronto, Canada. I work as a software engineer at HCLTech and build independent products in my own time.
        </p>
      </section>

      <section id="projects" aria-labelledby="projects-heading" className="scroll-mt-8 space-y-5">
        <div className="space-y-1">
          <h2 id="projects-heading" className={sectionTitle}>Currently building</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">Products I&apos;m actively working on.</p>
        </div>
        <div className="space-y-3">
          {featuredProducts.map((featured) => {
            const project = DATA.projects.find((item) => item.title === featured.title)!;
            return (
              <article key={project.title} className="overflow-hidden rounded-xl border bg-card text-card-foreground transition-colors hover:border-muted-foreground/50">
                <div className="grid items-center gap-3 p-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] sm:gap-4 sm:p-4">
                  <Link href={project.href} className="block overflow-hidden rounded-lg border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" aria-label={`Visit ${project.title}`}>
                    <Image src={project.image} alt={`${project.title} brand banner`} width={featured.imageWidth} height={featured.imageHeight} className="block h-auto w-full" />
                  </Link>
                  <div className="flex min-w-0 flex-col gap-2 px-1 pb-1 sm:px-0 sm:pb-0">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-lg font-semibold tracking-tight">{project.title}</h3>
                      <Badge variant={featured.status === "Pre-launch" ? "outline" : "secondary"}>{featured.status}</Badge>
                    </div>
                    <p className="text-sm leading-relaxed text-muted-foreground">{featured.description}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {featured.technologies.map((tag) => <Badge key={tag} variant="outline" className="font-normal">{tag}</Badge>)}
                    </div>
                    <Link href={project.href} className={textLink}>
                      Visit website <ArrowUpRight className="size-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        <details className="group rounded-xl border">
          <summary className={disclosure}>Other work <span className="flex items-center gap-2 text-muted-foreground">{olderProjects.length} projects <ChevronDown className="size-4 transition-transform group-open:rotate-180 motion-reduce:transition-none" aria-hidden="true" /></span></summary>
          <div className="grid grid-cols-1 gap-3 border-t p-4 sm:grid-cols-2">
            {olderProjects.map((project) => (
              <ProjectCard key={project.title} href={project.href} title={project.title} description={project.description} dates={project.dates} tags={project.technologies} image={project.image} links={project.links} />
            ))}
          </div>
        </details>
      </section>

      <section id="writing" aria-labelledby="writing-heading" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id="writing-heading" className={sectionTitle}>Latest writing</h2>
          <Link href="/blog" className={textLink}>All posts <ArrowUpRight className="size-4" aria-hidden="true" /></Link>
        </div>
        <ul className="divide-y rounded-xl border">
          {posts.map((post) => (
            <li key={post.slug}>
              <Link href={`/blog/${post.slug}`} className="group block rounded-md p-4 transition-colors hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-medium leading-snug group-hover:underline">{post.metadata.title}</h3>
                  <ArrowUpRight className="mt-1 size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                </div>
                <p className="mt-2 text-xs text-muted-foreground"><time dateTime={post.metadata.publishedAt}>{formatDate(post.metadata.publishedAt)}</time> · {readingTime(post.source)} min read</p>
              </Link>
            </li>
          ))}
        </ul>
        <details className="group rounded-lg border">
          <summary className={disclosure}>More selected articles <ChevronDown className="size-4 text-muted-foreground transition-transform group-open:rotate-180 motion-reduce:transition-none" aria-hidden="true" /></summary>
          <ul className="space-y-1 border-t px-4 py-2">
            <li><Link className={textLink} href="/blog/why-i-built-coprep-ai">Why I Built CoPrep AI</Link></li>
            <li><Link className={textLink} href="/blog/my-job-search-journey-in-canada">My Job Search in Canada: 500+ Applications and Two Offers</Link></li>
            <li><Link className={textLink} href="/blog/the-hardest-part-of-building-multiple-products-isnt-writing-code">The Hardest Part of Building Multiple Products Isn’t Writing Code</Link></li>
          </ul>
        </details>
      </section>

      <section id="work" aria-labelledby="work-heading" className="space-y-5">
        <h2 id="work-heading" className={sectionTitle}>Work experience</h2>
        <div className="space-y-3">
          {DATA.work.map((work) => (
            <ResumeCard key={work.company} logoUrl={work.logoUrl} altText={work.company} title={work.company} subtitle={work.title} href={work.href} badges={work.badges} period={`${work.start} - ${work.end ?? "Present"}`} description={work.description} />
          ))}
        </div>
        <div id="skills" className="space-y-3">
          <h3 className="text-sm font-semibold">Areas of expertise</h3>
          <div className="flex flex-wrap gap-2">
            {expertise.map((area) => <Badge key={area} variant="secondary" className="font-normal">{area}</Badge>)}
          </div>
          <details className="group rounded-lg border">
            <summary className={disclosure}>Full technical toolkit <ChevronDown className="size-4 text-muted-foreground transition-transform group-open:rotate-180 motion-reduce:transition-none" aria-hidden="true" /></summary>
            <div className="flex flex-wrap gap-1.5 border-t p-4">
              {DATA.skills.map((skill) => <Badge key={skill} variant="outline" className="font-normal">{skill}</Badge>)}
            </div>
          </details>
        </div>
      </section>

      <section id="achievements" aria-labelledby="achievements-heading" className="space-y-4">
        <h2 id="achievements-heading" className={sectionTitle}>Selected achievements</h2>
        <ul className="space-y-2">
          {[
            { title: "HackTheBrain 2025", result: "Top 4 finalist" },
            { title: "AWS DeepRacer 2024", result: "3rd place" },
            { title: "TBC & Matera Fintech Weekend 2024", result: "Finalist" },
          ].map((item) => (
            <li key={item.title} className="flex flex-wrap items-center justify-between gap-2 rounded-lg border p-3 text-sm">
              <span className="font-medium">{item.title}</span><span className="text-xs text-muted-foreground">{item.result}</span>
            </li>
          ))}
        </ul>
        <details id="hackathons" className="group rounded-xl border">
          <summary className={disclosure}>Hackathon details <ChevronDown className="size-4 text-muted-foreground transition-transform group-open:rotate-180 motion-reduce:transition-none" aria-hidden="true" /></summary>
          <div className="border-t p-4">
            <ul className="ml-4 divide-y divide-dashed border-l">
              {DATA.hackathons.map((project) => (
                <HackathonCard key={project.title} title={project.title} description={project.description} location={project.location} dates={project.dates} image={project.image} links={project.links} />
              ))}
            </ul>
          </div>
        </details>
        <details id="education" className="group rounded-xl border">
          <summary className={disclosure}>Education <ChevronDown className="size-4 text-muted-foreground transition-transform group-open:rotate-180 motion-reduce:transition-none" aria-hidden="true" /></summary>
          <div className="space-y-3 border-t p-4">
            {DATA.education.map((education) => <ResumeCard key={education.school} href={education.href} logoUrl={education.logoUrl} altText={education.school} title={education.school} subtitle={education.degree} period={`${education.start} - ${education.end}`} />)}
          </div>
        </details>
      </section>

      <section id="contact" aria-labelledby="contact-heading" className="space-y-4 border-t pt-8">
        <h2 id="contact-heading" className={sectionTitle}>Get in touch</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">Have something interesting to build, a question, or just want to say hi? I&apos;d love to hear from you.</p>
        <div className="flex flex-wrap gap-x-5 gap-y-1">
          <Link href={`mailto:${DATA.contact.email}`} className={textLink}>Email <ArrowUpRight className="size-4" aria-hidden="true" /></Link>
          {(["LinkedIn","GitHub","X"] as const).map((name) => (
            <Link key={name} href={DATA.contact.social[name].url} className={textLink}>{name}<ArrowUpRight className="size-4" aria-hidden="true" /></Link>
          ))}
        </div>
      </section>
    </main>
  );
}

