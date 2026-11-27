import { ArrowRight, Code2, MessageCircle } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { Reveal } from "@/components/Reveal";
import { ServiceIcon } from "@/components/ServiceIcon";
import { servicesList } from "@/lib/services";
import { site, whatsappHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Servicios",
  description:
    "Sitios web en 3 días, tiendas online, bots de WhatsApp, automatizaciones, desarrollo de aplicaciones, integración de CRM y herramientas SEO.",
};

export default function ServiciosPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[color:var(--band-soft)] pt-28">
        <div className="section-inner relative grid items-center gap-10 px-5 py-16 md:grid-cols-[1.2fr_0.8fr] md:px-8 md:py-24">
          <Reveal>
            <p className="kicker">
              <Code2 className="h-3.5 w-3.5" />
              Servicios Apiyam
            </p>
            <h1 className="display max-w-4xl text-4xl md:text-6xl">
              Soluciones digitales diseñadas para vender y automatizar
            </h1>
            <p className="mt-5 max-w-2xl text-[color:var(--ink-muted)]">
              Explora cada uno de nuestros servicios especializados. Cada línea de código
              está pensada para ahorrar tiempo, atraer clientes y escalar tu negocio.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp"
              >
                <MessageCircle className="h-4 w-4" />
                Cotizar por WhatsApp
              </a>
              <a href="#contacto-servicios" className="btn-ghost">
                Ir al formulario
              </a>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <div className="mx-auto w-full max-w-md">
              <div className="media-frame border-2 border-[color:var(--accent)]">
                <Image
                  src="/images/gen-custom-app.jpg"
                  alt="Servicios tecnológicos Apiyam"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 90vw, 420px"
                  priority
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section bg-[color:var(--navy-900)]">
        <div className="section-inner grid gap-5 md:grid-cols-2">
          {servicesList.map((service, i) => (
            <Reveal key={service.slug} delay={i * 65}>
              <Link
                href={`/servicios/${service.slug}`}
                className={`${service.tone} group flex h-full flex-col gap-5 p-5 transition hover:-translate-y-0.5 sm:flex-row sm:items-center`}
              >
                <div className="relative h-28 w-full shrink-0 overflow-hidden sm:h-28 sm:w-28">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className={`object-cover ${service.objectPosition ?? "object-center"}`}
                    sizes="120px"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-3">
                    <span className={i % 2 === 1 ? "icon-chip-warm" : "icon-chip"}>
                      <ServiceIcon name={service.icon} className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-[11px] font-semibold tracking-[0.16em] text-[color:var(--accent)] uppercase">
                        {service.kicker}
                      </p>
                      <h2 className="font-[family-name:var(--font-display)] text-lg text-[color:var(--ink)]">
                        {service.title}
                      </h2>
                    </div>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[color:var(--ink-muted)]">
                    {service.shortDescription}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold tracking-wide text-[color:var(--accent)] uppercase group-hover:gap-2.5 transition-all">
                    Ver detalle del servicio
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="contacto-servicios" className="section bg-[color:var(--band-sky)]">
        <div className="section-inner grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <div className="space-y-6 panel-ink p-8">
              <p className="relative z-[1] kicker kicker-on-dark">Hablemos hoy</p>
              <h2 className="relative z-[1] display display-on-dark text-3xl md:text-4xl">
                ¿No sabes cuál elegir? Te asesoramos sin costo
              </h2>
              <p className="relative z-[1] text-sm leading-relaxed text-white/85">
                Escríbenos directo por WhatsApp al {site.whatsappDisplay} o déjanos tus
                datos en el formulario y diseñamos una propuesta a tu medida.
              </p>
              <div className="relative z-[1] pt-2">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp w-full sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4" />
                  Escribir por WhatsApp
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="panel p-7 md:p-9">
              <h3 className="font-[family-name:var(--font-display)] text-2xl text-[color:var(--ink)]">
                Solicita tu cotización
              </h3>
              <p className="mt-1.5 mb-6 text-sm text-[color:var(--ink-muted)]">
                Cuéntanos sobre tu negocio y te respondemos a la brevedad.
              </p>
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
