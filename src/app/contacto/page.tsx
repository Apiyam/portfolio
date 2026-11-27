import { Clock, Mail, MessageCircle, Phone } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { ContactForm } from "@/components/ContactForm";
import { Reveal } from "@/components/Reveal";
import { site, whatsappHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contacto",
  description: "Contáctanos para crear tu sitio web, bot o app a medida.",
};

export default function ContactoPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[color:var(--band-soft)] pt-28">
        <div className="section-inner relative grid items-center gap-10 px-5 py-16 md:grid-cols-[1.15fr_0.85fr] md:px-8 md:py-22">
          <Reveal>
            <p className="kicker">
              <MessageCircle className="h-3.5 w-3.5" />
              Contacto
            </p>
            <h1 className="display max-w-3xl text-4xl md:text-6xl">
              Construyamos tu próximo proyecto digital
            </h1>
            <p className="mt-5 max-w-xl text-[color:var(--ink-muted)]">
              Cuéntanos tu idea. Respondemos con claridad y una propuesta alineada a tus
              objetivos.
            </p>
          </Reveal>
          <Reveal delay={80}>
            <div className="mx-auto w-full max-w-md">
              <div className="media-frame border-2 border-[color:var(--accent)]">
                <Image
                  src="/images/gen-ecommerce.jpg"
                  alt="Soluciones digitales para negocios — Apiyam"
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
        <div className="section-inner grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal>
            <div className="panel-ink space-y-6 p-7 md:p-8">
              <div className="relative z-[1] flex items-start gap-3.5">
                <span className="icon-chip-warm mt-0.5">
                  <MessageCircle className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs tracking-[0.18em] text-white/65 uppercase">
                    WhatsApp directo
                  </p>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-block text-lg font-semibold text-[#25D366] hover:underline"
                  >
                    {site.whatsappDisplay}
                  </a>
                </div>
              </div>

              <div className="relative z-[1] flex items-start gap-3.5">
                <span className="icon-chip mt-0.5">
                  <Phone className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs tracking-[0.18em] text-white/65 uppercase">
                    Teléfono
                  </p>
                  <ul className="mt-1 space-y-1">
                    {site.phones.map((phone) => (
                      <li key={phone}>
                        <a
                          href={`tel:${phone.replace(/\D/g, "")}`}
                          className="text-lg text-white hover:text-[#f5d08a]"
                        >
                          {phone}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="relative z-[1] flex items-start gap-3.5">
                <span className="icon-chip mt-0.5">
                  <Mail className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs tracking-[0.18em] text-white/65 uppercase">
                    Correo
                  </p>
                  <a
                    href={`mailto:${site.email}`}
                    className="mt-1 inline-block text-lg text-white hover:text-[#f5d08a]"
                  >
                    {site.email}
                  </a>
                </div>
              </div>

              <div className="relative z-[1] pt-2">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp w-full"
                >
                  <MessageCircle className="h-4 w-4" />
                  Abrir WhatsApp
                </a>
              </div>

              <div className="relative z-[1] flex items-start gap-2.5 border-t border-white/15 pt-5 text-sm leading-relaxed text-white/80">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#f5d08a]" />
                <p>
                  Horario orientativo: lunes a domingo, 09:00–17:00. También puedes dejar
                  tu mensaje y te respondemos a la brevedad.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="panel p-7 md:p-9">
              <h2 className="font-[family-name:var(--font-display)] text-2xl text-[color:var(--ink)]">
                Envíanos un mensaje
              </h2>
              <p className="mt-2 mb-6 text-sm text-[color:var(--ink-muted)]">
                Tus datos se guardan de forma segura en Neon Postgres.
              </p>
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
