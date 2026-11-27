"use client";

import { ArrowUpRight, MessageCircle, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { whatsappHref } from "@/lib/site";

export function Hero() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-[color:var(--band-ink)]">
      <div
        className={`absolute inset-0 transition-transform duration-[9s] ease-out will-change-transform ${
          ready ? "scale-110" : "scale-100"
        }`}
      >
        <Image
          src="/images/bd-1.jpg"
          alt="Trabajo digital con Apiyam"
          fill
          priority
          className="object-cover object-[center_28%]"
          sizes="100vw"
        />
      </div>

      <div className="absolute inset-y-0 left-0 hidden w-[58%] bg-[color:var(--band-ink)]/90 md:block" />
      <div className="absolute inset-x-0 bottom-0 h-[64%] bg-[color:var(--band-ink)]/90 md:hidden" />
      <div className="absolute inset-y-0 left-[58%] hidden w-3 bg-[color:var(--warm)] md:block" />
      <div
        className={`absolute -right-8 top-24 h-48 w-48 bg-[color:var(--accent)] transition duration-1000 md:h-64 md:w-64 ${
          ready ? "translate-x-0 opacity-100" : "translate-x-10 opacity-0"
        }`}
      />
      <div
        className={`absolute bottom-0 right-0 h-24 w-[44%] bg-[color:var(--warm)] transition duration-1000 delay-200 ${
          ready ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
        }`}
      />

      <div className="relative mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-5 pb-16 pt-28 md:justify-center md:px-8 md:pb-24">
        <p className="mb-3 inline-flex w-fit items-center gap-2 bg-white/10 px-3 py-1.5 text-xs font-semibold tracking-[0.18em] text-[#f5d08a] uppercase">
          <Sparkles className="h-3.5 w-3.5" />
          Desarrollo web · IA · Software
        </p>

        <p
          className={`font-[family-name:var(--font-display)] text-[clamp(3.2rem,12vw,8rem)] leading-[0.88] text-white transition duration-700 ${
            ready ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          Apiyam
        </p>

        <div
          className={`mt-5 max-w-xl transition duration-700 delay-150 ${
            ready ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <h1 className="display display-on-dark text-3xl sm:text-4xl md:text-5xl">
            Crea la página web perfecta para tu negocio
          </h1>
          <p className="mt-4 max-w-md text-base leading-relaxed text-white/85 md:text-lg">
            Sitios, bots e IA que convierten visitas en clientes.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/contacto" className="btn-primary">
              Empezar ahora
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
