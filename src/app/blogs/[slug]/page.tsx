import { ArrowLeft, MessageCircle } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ensureSchema, getSql } from "@/lib/db";
import { whatsappHref } from "@/lib/site";

export const instant = false;

type Post = {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  published_at: string;
};

const postImages: Record<string, string> = {
  "automatiza-tu-negocio-con-bots": "/images/gen-whatsapp-bot.jpg",
  "sitio-web-que-vende": "/images/gen-web-design.jpg",
  "integraciones-que-conectan": "/images/gen-ai-automation.jpg",
};

async function getPost(slug: string): Promise<Post | null> {
  await connection();
  await ensureSchema();
  const sql = getSql();
  const rows = await sql`
    SELECT id, slug, title, excerpt, body, published_at
    FROM blog_posts
    WHERE slug = ${slug}
    LIMIT 1
  `;
  return (rows[0] as Post | undefined) ?? null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return {
    title: slug
      .split("-")
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" "),
  };
}

async function PostContent({ slugPromise }: { slugPromise: Promise<string> }) {
  const slug = await slugPromise;
  const post = await getPost(slug);
  if (!post) notFound();

  const cover = postImages[post.slug] ?? "/images/hero-tech.jpg";

  return (
    <>
      <Link
        href="/blogs"
        className="inline-flex items-center gap-2 text-sm text-[color:var(--ink-soft)] hover:text-[color:var(--ink)]"
      >
        <ArrowLeft className="h-4 w-4" />
        Volver al blog
      </Link>
      <p className="kicker mt-8">Artículo</p>
      <h1 className="display max-w-3xl text-4xl md:text-6xl">{post.title}</h1>
      <time className="mt-4 block text-sm text-[color:var(--ink-soft)]">
        {new Date(post.published_at).toLocaleDateString("es-MX", {
          year: "numeric",
          month: "long",
          day: "numeric",
        })}
      </time>

      <div className="mt-8 max-w-3xl overflow-hidden border-2 border-[color:var(--accent)]">
        <div className="relative aspect-[16/9] w-full">
          <Image
            src={cover}
            alt={post.title}
            fill
            priority
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 768px"
          />
        </div>
      </div>

      <p className="mt-8 max-w-2xl text-lg font-medium text-[color:var(--ink)]">
        {post.excerpt}
      </p>
      <div className="mt-6 max-w-2xl space-y-4 text-base leading-relaxed text-[color:var(--ink-muted)]">
        {post.body.split("\n").map((paragraph) => (
          <p key={paragraph.slice(0, 24)}>{paragraph}</p>
        ))}
      </div>

      <div className="mt-12 max-w-2xl panel-teal p-7">
        <h2 className="font-[family-name:var(--font-display)] text-2xl text-white">
          ¿Quieres aplicar esto en tu negocio?
        </h2>
        <p className="mt-2 text-sm text-white/90">
          Platiquemos por WhatsApp y armamos una estrategia digital a tu medida.
        </p>
        <div className="mt-5">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp"
          >
            <MessageCircle className="h-4 w-4" />
            Escribir por WhatsApp
          </a>
        </div>
      </div>
    </>
  );
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const slugPromise = params.then((p) => p.slug);

  return (
    <article className="pt-28">
      <div className="section-inner px-5 py-16 md:px-8 md:py-20">
        <Suspense fallback={<p className="text-[color:var(--ink-soft)]">Cargando artículo…</p>}>
          <PostContent slugPromise={slugPromise} />
        </Suspense>
      </div>
    </article>
  );
}
