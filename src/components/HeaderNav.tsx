"use client";

import { ChevronDown } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { servicesList } from "@/lib/services";
import { nav, site, whatsappHref } from "@/lib/site";

export function HeaderNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setMobileServicesOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "border-b border-black/8 bg-white/95 backdrop-blur-xl"
          : "bg-white/85 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3 md:px-8">
        <Link href="/" className="group flex items-center gap-3">
          <Image
            src="/logo.jpg"
            alt={site.name}
            width={48}
            height={48}
            className="h-11 w-11 rounded-full object-cover ring-2 ring-[color:var(--accent)]/35 transition group-hover:ring-[color:var(--accent)]"
            priority
          />
          <span className="font-[family-name:var(--font-display)] text-xl tracking-tight text-[color:var(--ink)] md:text-2xl">
            {site.name}
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {nav.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            if (item.href === "/servicios") {
              return (
                <div key={item.href} className="group relative py-2">
                  <Link
                    href={item.href}
                    className={`inline-flex items-center gap-1 text-sm font-medium transition ${
                      active
                        ? "text-[color:var(--ink)]"
                        : "text-[color:var(--ink-muted)] hover:text-[color:var(--ink)]"
                    }`}
                  >
                    {item.label}
                    <ChevronDown className="h-3.5 w-3.5 transition group-hover:rotate-180" />
                  </Link>

                  <div className="invisible absolute left-0 top-full z-50 w-64 pt-1 opacity-0 transition-all duration-150 group-hover:visible group-hover:opacity-100">
                    <div className="panel border border-black/10 bg-white p-2 shadow-lg">
                      <Link
                        href="/servicios"
                        className="block border-b border-black/6 px-3 py-2 text-xs font-bold tracking-wider text-[color:var(--accent)] uppercase hover:bg-[color:var(--mist)]"
                      >
                        Todos los servicios
                      </Link>
                      {servicesList.map((service) => (
                        <Link
                          key={service.slug}
                          href={`/servicios/${service.slug}`}
                          className={`block px-3 py-2 text-sm transition hover:bg-[color:var(--mist)] ${
                            pathname === `/servicios/${service.slug}`
                              ? "font-semibold text-[color:var(--accent)]"
                              : "text-[color:var(--ink)]"
                          }`}
                        >
                          {service.title}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium transition ${
                  active
                    ? "text-[color:var(--ink)]"
                    : "text-[color:var(--ink-muted)] hover:text-[color:var(--ink)]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp !min-w-0 !px-4 !py-2 text-sm"
          >
            WhatsApp
          </a>
        </nav>

        <button
          type="button"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-black/10 text-[color:var(--ink)] md:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">Menú</span>
          <div className="flex w-5 flex-col gap-1.5">
            <span
              className={`h-0.5 bg-[color:var(--ink)] transition ${open ? "translate-y-2 rotate-45" : ""}`}
            />
            <span
              className={`h-0.5 bg-[color:var(--ink)] transition ${open ? "opacity-0" : ""}`}
            />
            <span
              className={`h-0.5 bg-[color:var(--ink)] transition ${open ? "-translate-y-2 -rotate-45" : ""}`}
            />
          </div>
        </button>
      </div>

      {open ? (
        <div className="max-h-[82svh] overflow-y-auto border-t border-black/8 bg-white px-5 py-4 md:hidden">
          <div className="flex flex-col gap-2">
            {nav.map((item) => {
              if (item.href === "/servicios") {
                return (
                  <div key={item.href}>
                    <button
                      type="button"
                      onClick={() => setMobileServicesOpen((v) => !v)}
                      className="flex w-full items-center justify-between rounded-md px-2 py-2 text-base text-[color:var(--ink)] hover:bg-black/5"
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`h-4 w-4 transition ${
                          mobileServicesOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {mobileServicesOpen ? (
                      <div className="ml-3 mt-1 flex flex-col border-l-2 border-[color:var(--accent)]/40 pl-3">
                        <Link
                          href="/servicios"
                          className="py-1.5 text-xs font-bold tracking-wider text-[color:var(--accent)] uppercase"
                        >
                          Ver todos los servicios
                        </Link>
                        {servicesList.map((service) => (
                          <Link
                            key={service.slug}
                            href={`/servicios/${service.slug}`}
                            className="py-1.5 text-sm text-[color:var(--ink-muted)] hover:text-[color:var(--ink)]"
                          >
                            {service.title}
                          </Link>
                        ))}
                      </div>
                    ) : null}
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-md px-2 py-2 text-base text-[color:var(--ink)] hover:bg-black/5"
                >
                  {item.label}
                </Link>
              );
            })}
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp mt-2 text-center"
            >
              WhatsApp
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
