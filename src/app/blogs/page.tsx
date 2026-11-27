import { ArrowRight, BookOpen } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import { Reveal } from "@/components/Reveal";
import { ensureSchema, getSql, seedBlogPostsIfEmpty } from "@/lib/db";

export const metadata: Metadata = {
  title: "Blogs",
  description: "Ideas sobre desarrollo web, automatización e inteligencia artificial.",
};

type Post = {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  published_at: string;
};

const postImages: Record<string, string> = {
  "automatiza-tu-negocio-con-bots": "/images/gen-whatsapp-bot.jpg",
  "sitio-web-que-vende": "/images/gen-web-design.jpg",
  "integraciones-que-conectan": "/images/gen-ai-automation.jpg",
};

const fallbackImages = [
  "/images/gen-whatsapp-bot.jpg",
  "/images/gen-web-design.jpg",
  "/images/gen-ai-automation.jpg",
  "/images/gen-crm-seo.jpg",
];

async function getPosts(): Promise<Post[]> {
  await connection();
  await ensureSchema();
  await seedBlogPostsIfEmpty();
  const sql = getSql();
  const rows = await sql`
    SELECT id, slug, title, excerpt, published_at
    FROM blog_posts
    ORDER BY published_at DESC
  `;
  return rows as Post[];
}

async function PostsGrid() {
  const posts = await getPosts();

  if (posts.length === 0) {
    return <p className="text-[color:var(--ink-muted)]">Aún no hay publicaciones disponibles.</p>;
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {posts.map((post, i) => {
        const img = postImages[post.slug] ?? fallbackImages[i % fallbackImages.length];
        const tone = i % 3 === 1 ? "panel-soft" : i % 3 === 2 ? "panel-sky" : "panel";
        return (
          <Reveal key={post.id} delay={i * 80}>
            <Link
              href={`/blogs/${post.slug}`}
              className={`${tone} group flex h-full flex-col overflow-hidden transition hover:-translate-y-1`}
            >
              <div className="relative h-48 w-full overflow-hidden">
                <Image
                  src={img}
                  alt={post.title}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <time className="text-xs font-semibold tracking-wider text-[color:var(--accent)] uppercase">
                  {new Date(post.published_at).toLocaleDateString("es-MX", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </time>
                <h2 className="mt-2.5 font-[family-name:var(--font-display)] text-xl text-[color:var(--ink)]">
                  {post.title}
                </h2>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-[color:var(--ink-muted)]">
                  {post.excerpt}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold tracking-wide text-[color:var(--accent)] uppercase transition-all group-hover:gap-2.5">
                  Leer artículo
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          </Reveal>
        );
      })}
    </div>
  );
}

export default function BlogsPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[color:var(--band-soft)] pt-28">
        <div className="section-inner relative grid items-center gap-10 px-5 py-16 md:grid-cols-[1.15fr_0.85fr] md:px-8 md:py-22">
          <Reveal>
            <p className="kicker">
              <BookOpen className="h-3.5 w-3.5" />
              Blog Apiyam
            </p>
            <h1 className="display max-w-3xl text-4xl md:text-6xl">
              Ideas para crecer en digital
            </h1>
            <p className="mt-5 max-w-xl text-[color:var(--ink-muted)]">
              Artículos sobre sitios que convierten, bots inteligentes e integraciones
              que hacen fluir tu operación.
            </p>
          </Reveal>
          <Reveal delay={80}>
            <div className="mx-auto w-full max-w-md">
              <div className="media-frame border-2 border-[color:var(--accent)]">
                <Image
                  src="/images/gen-ai-automation.jpg"
                  alt="Artículos de tecnología e IA"
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 768px) 90vw, 420px"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section bg-[color:var(--navy-900)]">
        <div className="section-inner">
          <Suspense
            fallback={<p className="text-[color:var(--ink-soft)]">Cargando artículos…</p>}
          >
            <PostsGrid />
          </Suspense>
        </div>
      </section>
    </>
  );
}
