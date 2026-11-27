import type { Metadata } from "next";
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
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {posts.map((post, i) => (
        <Reveal key={post.id} delay={i * 80}>
          <article className="flex h-full flex-col border border-white/10 bg-white/[0.03] p-6">
            <time className="text-xs tracking-wide text-[color:var(--ink-soft)] uppercase">
              {new Date(post.published_at).toLocaleDateString("es-MX", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </time>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-xl text-[color:var(--ink)]">
              {post.title}
            </h2>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-[color:var(--ink-muted)]">
              {post.excerpt}
            </p>
            <Link
              href={`/blogs/${post.slug}`}
              className="mt-5 text-sm font-semibold text-[color:var(--accent-soft)] hover:underline"
            >
              Leer más →
            </Link>
          </article>
        </Reveal>
      ))}
    </div>
  );
}

export default function BlogsPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[color:var(--mist)] pt-28">
        <div className="section-inner relative px-5 py-16 md:px-8 md:py-20">
          <Reveal>
            <p className="kicker">Blog</p>
            <h1 className="display max-w-3xl text-4xl md:text-6xl">
              Ideas para crecer en digital
            </h1>
            <p className="mt-5 max-w-xl text-[color:var(--ink-muted)]">
              Artículos sobre sitios que convierten, bots inteligentes e integraciones
              que hacen fluir tu operación.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section !pt-0 bg-[color:var(--navy-900)]">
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
