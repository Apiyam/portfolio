import Image from "next/image";
import Link from "next/link";
import { servicesList } from "@/lib/services";
import { nav, site, whatsappHref } from "@/lib/site";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-black/8 bg-[color:var(--mist)]">
      <div className="relative mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_1.1fr_1fr] md:px-8">
        <div>
          <div className="mb-4 flex items-center gap-3">
            <Image
              src="/logo.jpg"
              alt={site.name}
              width={44}
              height={44}
              className="h-11 w-11 rounded-full object-cover"
            />
            <div>
              <p className="font-[family-name:var(--font-display)] text-xl text-[color:var(--ink)]">
                {site.name}
              </p>
              <p className="text-sm text-[color:var(--ink-soft)]">{site.tagline}</p>
            </div>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[color:var(--ink-muted)]">
            Convertimos sueños en software de alto impacto: sitios, automatizaciones
            y apps que acercan tu negocio a sus objetivos.
          </p>
        </div>

        <div>
          <p className="mb-3 text-xs font-semibold tracking-[0.18em] text-[color:var(--ink-soft)] uppercase">
            Menú
          </p>
          <ul className="space-y-2">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm text-[color:var(--ink-muted)] transition hover:text-[color:var(--ink)]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-3 text-xs font-semibold tracking-[0.18em] text-[color:var(--ink-soft)] uppercase">
            Servicios
          </p>
          <ul className="space-y-2">
            {servicesList.map((service) => (
              <li key={service.slug}>
                <Link
                  href={`/servicios/${service.slug}`}
                  className="text-sm text-[color:var(--ink-muted)] transition hover:text-[color:var(--accent)]"
                >
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-3 text-xs font-semibold tracking-[0.18em] text-[color:var(--ink-soft)] uppercase">
            Contáctanos
          </p>
          <ul className="space-y-2 text-sm text-[color:var(--ink-muted)]">
            {site.phones.map((phone) => (
              <li key={phone}>
                <a
                  href={`tel:${phone.replace(/\D/g, "")}`}
                  className="hover:text-[color:var(--ink)]"
                >
                  {phone}
                </a>
              </li>
            ))}
            <li>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[color:var(--accent)] hover:underline"
              >
                WhatsApp {site.whatsappDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="hover:text-[color:var(--ink)]">
                {site.email}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="relative border-t border-black/8 px-5 py-5 text-center text-xs text-[color:var(--ink-soft)] md:px-8">
        © 2026 {site.name}. Todos los derechos reservados.
      </div>
    </footer>
  );
}
