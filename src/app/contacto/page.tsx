import type { Metadata } from "next";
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
      <section className="relative overflow-hidden bg-[color:var(--mist)] pt-28">
        <div className="section-inner relative px-5 py-16 md:px-8 md:py-20">
          <Reveal>
            <p className="kicker">Contacto</p>
            <h1 className="display max-w-3xl text-4xl md:text-6xl">
              Contáctanos
            </h1>
            <p className="mt-5 max-w-xl text-[color:var(--ink-muted)]">
              Cuéntanos tu idea. Respondemos con claridad y una propuesta alineada a tus
              objetivos.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section !pt-0 bg-[color:var(--navy-900)]">
        <div className="section-inner grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal>
            <div className="space-y-6 panel p-7">
              <div>
                <p className="text-xs tracking-[0.18em] text-[color:var(--ink-soft)] uppercase">
                  WhatsApp
                </p>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block text-lg text-[#25D366] hover:underline"
                >
                  {site.whatsappDisplay}
                </a>
              </div>
              <div>
                <p className="text-xs tracking-[0.18em] text-[color:var(--ink-soft)] uppercase">
                  Teléfono
                </p>
                <ul className="mt-2 space-y-1">
                  {site.phones.map((phone) => (
                    <li key={phone}>
                      <a
                        href={`tel:${phone.replace(/\D/g, "")}`}
                        className="text-lg text-[color:var(--ink)] hover:text-[color:var(--accent-soft)]"
                      >
                        {phone}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-xs tracking-[0.18em] text-[color:var(--ink-soft)] uppercase">
                  Correo
                </p>
                <a
                  href={`mailto:${site.email}`}
                  className="mt-2 inline-block text-lg text-[color:var(--ink)] hover:text-[color:var(--accent-soft)]"
                >
                  {site.email}
                </a>
              </div>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp w-full"
              >
                Abrir WhatsApp
              </a>
              <p className="text-sm leading-relaxed text-[color:var(--ink-muted)]">
                Horario orientativo: lunes a domingo, 09:00–17:00. También puedes dejar
                tu mensaje y te respondemos a la brevedad.
              </p>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="panel-dark p-7 md:p-9">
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
