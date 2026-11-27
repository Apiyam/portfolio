import {
  ArrowUpRight,
  Bot,
  Code2,
  Cog,
  Globe,
  MessageCircle,
  Plug,
  TrendingUp,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { whatsappHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Servicios",
  description:
    "Sitios web, bots con IA, apps empresariales e integraciones para hacer crecer tu negocio.",
};

const services = [
  {
    title: "Diseño y desarrollo web",
    text: "Sitios a medida, rápidos, móviles y con SEO integrado para atraer y convertir.",
    image: "/images/w2.jpg",
    Icon: Globe,
    tone: "panel",
  },
  {
    title: "Bots e inteligencia artificial",
    text: "Atención 24/7, captura de leads y flujos conversacionales alineados a tu marca.",
    image: "/images/se-1.jpg",
    Icon: Bot,
    tone: "panel-soft",
  },
  {
    title: "Aplicaciones empresariales",
    text: "Software personalizado para procesos complejos, escalable y fácil de usar.",
    image: "/images/a1.jpg",
    Icon: Code2,
    tone: "panel-sky",
  },
  {
    title: "Integraciones",
    text: "Conectamos CRM, WhatsApp Business API, calendarios, formularios y más.",
    image: "/images/hero-bg.jpg",
    Icon: Plug,
    tone: "panel",
  },
  {
    title: "Automatización de operaciones",
    text: "Eliminamos tareas repetitivas para que tu equipo se enfoque en lo que importa.",
    image: "/images/bd-1.jpg",
    Icon: Cog,
    tone: "panel-soft",
  },
  {
    title: "Estrategia digital que vende",
    text: "Diseñamos experiencias y embudos pensados para resultados, no solo para lucir bien.",
    image: "/images/team2.png",
    Icon: TrendingUp,
    tone: "panel-sky",
  },
];

export default function ServiciosPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[color:var(--band-soft)] pt-28">
        <div className="section-inner relative grid items-center gap-10 px-5 py-16 md:grid-cols-[1.2fr_0.8fr] md:px-8 md:py-24">
          <Reveal>
            <p className="kicker">
              <Code2 className="h-3.5 w-3.5" />
              Servicios
            </p>
            <h1 className="display max-w-4xl text-4xl md:text-6xl">
              Lo que ofrecemos para hacer crecer tu negocio
            </h1>
            <p className="mt-5 max-w-2xl text-[color:var(--ink-muted)]">
              Tecnología con propósito: web, automatización y software que entienden tu
              operación y potencian tus ventas.
            </p>
          </Reveal>
          <Reveal delay={80}>
            <div className="mx-auto max-w-sm">
              <div className="media-frame">
                <Image
                  src="/images/a1.jpg"
                  alt="Servicios Apiyam"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 90vw, 340px"
                  priority
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section bg-[color:var(--navy-900)]">
        <div className="section-inner grid gap-5 md:grid-cols-2">
          {services.map((service, i) => {
            const Icon = service.Icon;
            return (
              <Reveal key={service.title} delay={i * 70}>
                <article
                  className={`${service.tone} flex h-full flex-col gap-5 p-5 sm:flex-row sm:items-center`}
                >
                  <div className="relative h-24 w-full shrink-0 overflow-hidden sm:h-24 sm:w-24">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover"
                      sizes="100px"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-3">
                      <span className="icon-chip">
                        <Icon className="h-4 w-4" />
                      </span>
                      <h2 className="font-[family-name:var(--font-display)] text-lg text-[color:var(--ink)]">
                        {service.title}
                      </h2>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-[color:var(--ink-muted)]">
                      {service.text}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="section band-code bg-[color:var(--band-ink)]">
        <div className="section-inner px-6 text-center md:px-10">
          <Reveal>
            <h2 className="display display-on-dark text-3xl md:text-4xl">
              Cada línea de código acerca tu negocio a sus objetivos
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-white/85">
              No solo desarrollamos tecnología. Creamos herramientas que entienden tu
              negocio y potencian tu crecimiento.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp"
              >
                <MessageCircle className="h-4 w-4" />
                Cotizar por WhatsApp
              </a>
              <Link href="/contacto" className="btn-ghost-light">
                Solicitar cotización
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
