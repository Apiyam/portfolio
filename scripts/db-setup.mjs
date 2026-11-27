import { neon } from "@neondatabase/serverless";
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

function loadEnvLocal() {
  const path = resolve(process.cwd(), ".env.local");
  if (!existsSync(path)) return;
  for (const line of readFileSync(path, "utf8").split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq);
    let value = trimmed.slice(eq + 1);
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (!process.env[key]) process.env[key] = value;
  }
}

loadEnvLocal();

const url = process.env.DATABASE_URL;
if (!url) {
  console.error("DATABASE_URL missing");
  process.exit(1);
}

const sql = neon(url);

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

const rows = await sql`SELECT COUNT(*)::int AS count FROM blog_posts`;
if ((rows[0]?.count ?? 0) === 0) {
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
  console.log("Seeded blog_posts");
} else {
  console.log("blog_posts already seeded");
}

const health = await sql`SELECT NOW() AS now, current_database() AS db`;
console.log("DB OK:", health[0]);
console.log("Schema ready");
