export const site = {
  name: "Apiyam",
  tagline: "Desarrollo web con creatividad",
  description:
    "Diseñamos sitios web de alto impacto, bots inteligentes y software a medida para hacer crecer tu negocio.",
  email: "hola@apiyam.com",
  phones: ["+52 (777) 5442222"],
  whatsapp: "527775443825",
  whatsappDisplay: "+52 777 544 3825",
  url: "https://apiyam.com",
};

export function buildWhatsappHref(message?: string) {
  const text = message ?? "Hola Apiyam, me interesa cotizar un proyecto.";
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}

export const whatsappHref = buildWhatsappHref();

export const nav = [
  { href: "/", label: "Inicio" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/servicios", label: "Servicios" },
  { href: "/blogs", label: "Blogs" },
  { href: "/contacto", label: "Contacto" },
] as const;
