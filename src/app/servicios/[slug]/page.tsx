import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactForm } from "@/components/ContactForm";
import { Reveal } from "@/components/Reveal";
import { ServiceIcon } from "@/components/ServiceIcon";
import { getServiceBySlug, servicesList } from "@/lib/services";
import { buildWhatsappHref, site } from "@/lib/site";

export function generateStaticParams() {
  return servicesList.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: "Servicio" };
  return {
    title: service.title,
    description: service.shortDescription,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const serviceWhatsappHref = buildWhatsappHref(service.whatsappText);
  const otherServices = servicesList.filter((s) => s.slug !== service.slug);

  return (
    <>
      {/* Hero del servicio */}
      <section className="relative overflow-hidden band-code bg-[color:var(--band-ink)] pt-28">
        <div className="section-inner grid items-center gap-10 px-5 py-16 md:px-8 md:py-22 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal>
            <Link
              href="/servicios"
              className="mb-6 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.15em] text-white/70 uppercase transition hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Todos los servicios
            </Link>
            <div>
              <span className="inline-flex items-center gap-2 bg-white/10 px-3 py-1.5 text-xs font-semibold tracking-[0.18em] text-[#f5d08a] uppercase">
                <ServiceIcon name={service.icon} className="h-3.5 w-3.5" />
                {service.kicker}
              </span>
            </div>
            <h1 className="display display-on-dark mt-4 text-3xl sm:text-4xl md:text-5xl">
              {service.heroHeadline}
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/85 md:text-lg">
              {service.heroSubtitle}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={serviceWhatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp"
              >
                <MessageCircle className="h-4 w-4" />
                Cotizar por WhatsApp
              </a>
              <a href="#cotizar" className="btn-ghost-light">
                Llenar formulario
              </a>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="mx-auto w-full max-w-md">
              <div className="media-frame border-2 border-[color:var(--warm)]">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  priority
                  className={`object-cover ${service.objectPosition ?? "object-center"}`}
                  sizes="(max-width: 1024px) 90vw, 420px"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Beneficios clave */}
      <section className="section bg-[color:var(--band-soft)]">
        <div className="section-inner">
          <Reveal>
            <p className="kicker">
              <Sparkles className="h-3.5 w-3.5" />
              Por qué elegir {service.title}
            </p>
            <h2 className="display max-w-3xl text-3xl md:text-4xl">
              Beneficios pensados para hacer crecer tu negocio
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {service.highlights.map((item, i) => (
              <Reveal key={item.title} delay={i * 75}>
                <article
                  className={`${
                    i % 2 === 0 ? "panel" : "panel-sky"
                  } h-full border-l-4 border-l-[color:var(--accent)] p-6`}
                >
                  <h3 className="font-[family-name:var(--font-display)] text-xl text-[color:var(--ink)]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[color:var(--ink-muted)]">
                    {item.text}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Qué incluye + CTA rápido */}
      <section className="section bg-white">
        <div className="section-inner grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <p className="kicker">Alcance del servicio</p>
            <h2 className="display text-3xl md:text-4xl">
              ¿Qué incluye {service.title.toLowerCase()}?
            </h2>
            <ul className="mt-6 space-y-3.5">
              {service.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm leading-relaxed text-[color:var(--ink)] md:text-base"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[color:var(--accent)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={100}>
            <div className="panel-teal p-8">
              <p className="text-xs font-bold tracking-[0.18em] text-white/80 uppercase">
                Atención directa
              </p>
              <h3 className="mt-2 font-[family-name:var(--font-display)] text-2xl text-white">
                ¿Listo para arrancar con {service.title.toLowerCase()}?
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/90">
                Platica directamente con nosotros en WhatsApp ({site.whatsappDisplay}) y
                recibe tiempos, alcances y propuesta clara para tu proyecto.
              </p>
              <div className="mt-6">
                <a
                  href={serviceWhatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp w-full sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4" />
                  Hablar por WhatsApp
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Formulario de contacto + CTA WhatsApp */}
      <section id="cotizar" className="section bg-[color:var(--band-sky)]">
        <div className="section-inner grid gap-10 lg:grid-cols-[0.88fr_1.12fr]">
          <Reveal>
            <div className="panel-ink space-y-6 p-8">
              <p className="relative z-[1] kicker kicker-on-dark">Cotiza ahora</p>
              <h2 className="relative z-[1] display display-on-dark text-3xl md:text-4xl">
                Solicita información sobre {service.title}
              </h2>
              <p className="relative z-[1] text-sm leading-relaxed text-white/85">
                Puedes escribirnos en tiempo real por WhatsApp o completar el formulario:
                guardamos tu solicitud en nuestra base de datos y te contactamos muy pronto.
              </p>

              <div className="relative z-[1] space-y-3 border-t border-white/15 pt-5 text-sm text-white/85">
                <p>
                  <strong className="text-white">WhatsApp:</strong>{" "}
                  <a
                    href={serviceWhatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#25D366] hover:underline"
                  >
                    {site.whatsappDisplay}
                  </a>
                </p>
                <p>
                  <strong className="text-white">Correo:</strong>{" "}
                  <a href={`mailto:${site.email}`} className="hover:underline">
                    {site.email}
                  </a>
                </p>
              </div>

              <div className="relative z-[1] pt-2">
                <a
                  href={serviceWhatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp w-full"
                >
                  <MessageCircle className="h-4 w-4" />
                  Enviar WhatsApp directo
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="panel p-7 md:p-9">
              <h3 className="font-[family-name:var(--font-display)] text-2xl text-[color:var(--ink)]">
                Envíanos un mensaje
              </h3>
              <p className="mt-1.5 mb-6 text-sm text-[color:var(--ink-muted)]">
                Servicio seleccionado:{" "}
                <strong className="text-[color:var(--ink)]">{service.title}</strong>
              </p>
              <ContactForm defaultService={service.title} />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Otros servicios */}
      <section className="section bg-[color:var(--navy-900)]">
        <div className="section-inner">
          <Reveal>
            <p className="kicker">Explora más</p>
            <h2 className="display text-2xl md:text-4xl">Otros servicios de Apiyam</h2>
          </Reveal>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {otherServices.map((other, i) => (
              <Reveal key={other.slug} delay={i * 55}>
                <Link
                  href={`/servicios/${other.slug}`}
                  className="panel group flex h-full flex-col justify-between p-5 transition hover:-translate-y-0.5"
                >
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="icon-chip">
                        <ServiceIcon name={other.icon} className="h-4 w-4" />
                      </span>
                      <h3 className="font-[family-name:var(--font-display)] text-base text-[color:var(--ink)]">
                        {other.title}
                      </h3>
                    </div>
                    <p className="mt-3 text-xs leading-relaxed text-[color:var(--ink-muted)]">
                      {other.shortDescription}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[color:var(--accent)] uppercase group-hover:gap-2.5 transition-all">
                    Ir al servicio
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
