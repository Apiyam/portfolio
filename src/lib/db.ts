import { neon } from "@neondatabase/serverless";

export function getSql() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error("DATABASE_URL is not set");
  }
  return neon(url);
}

export async function ensureSchema() {
  const sql = getSql();
  await sql`
    CREATE TABLE IF NOT EXISTS contact_leads (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT,
      company TEXT,
      message TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;
  await sql`
    CREATE TABLE IF NOT EXISTS blog_posts (
      id SERIAL PRIMARY KEY,
      slug TEXT NOT NULL UNIQUE,
      title TEXT NOT NULL,
      excerpt TEXT NOT NULL,
      body TEXT NOT NULL,
      published_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;
}

export async function seedBlogPostsIfEmpty() {
  const sql = getSql();
  const rows = await sql`SELECT COUNT(*)::int AS count FROM blog_posts`;
  if ((rows[0]?.count as number) > 0) return;

  await sql`
    INSERT INTO blog_posts (slug, title, excerpt, body) VALUES
    (
      'automatiza-tu-negocio-con-bots',
      'Automatiza tu negocio con bots inteligentes',
      'Cómo los chatbots y la IA liberan tiempo, capturan leads y mejoran la atención 24/7.',
      'La automatización ya no es un lujo: es la diferencia entre responder a tiempo y perder oportunidades. En Apiyam diseñamos bots a la medida de tu marca, conectados a WhatsApp, CRM y formularios, para que cada conversación avance hacia una conversión.'
    ),
    (
      'sitio-web-que-vende',
      'Tu sitio web debe vender, no solo existir',
      'Diseño, velocidad y SEO integrados para convertir visitas en clientes reales.',
      'Un sitio bonito no basta. Necesitas claridad de mensaje, velocidad, experiencia móvil impecable y llamadas a la acción que guíen al usuario. Construimos páginas pensadas para posicionar y convertir.'
    ),
    (
      'integraciones-que-conectan',
      'Integraciones que hacen fluir tu operación',
      'CRM, calendarios, WhatsApp Business API y más: todo conectado sin fricción.',
      'Cuando tus herramientas hablan entre sí, tu equipo deja de copiar datos a mano. Integramos los sistemas que ya usas para que la información fluya y tus procesos escalen con tu negocio.'
    )
  `;
}
