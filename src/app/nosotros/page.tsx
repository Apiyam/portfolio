import {
  ArrowUpRight,
  Compass,
  HeartHandshake,
  MessageCircle,
  Rocket,
  Sparkles,
  Target,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { whatsappHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Nosotros",
  description:
    "Qué es Apiyam, nuestra misión, visión y por qué somos tu mejor opción en desarrollo web.",
};

const abc = [
  {
    title: "Tu negocio primero",
    text: "Cada línea de código que escribimos tiene un propósito: hacer que tu negocio crezca.",
    Icon: Rocket,
    tone: "panel",
  },
  {
    title: "Hablamos tu idioma",
    text: "Cero tecnicismos, resultados reales, explicados con claridad. Caminamos contigo.",
    Icon: MessageCircle,
    tone: "panel-soft",
  },
  {
    title: "Socios, no proveedores",
    text: "Nos involucramos en tu visión como si fuera nuestra. Tu éxito es nuestro éxito.",
    Icon: HeartHandshake,
    tone: "panel-sky",
  },
];

const stats = [
  { label: "Clientes satisfechos", value: "100+" },
  { label: "Años de experiencia", value: "10+" },
  { label: "Usuarios de nuestras apps", value: "10k+" },
];

export default function NosotrosPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[color:var(--band-soft)] pt-28">
        <div className="section-inner relative grid items-center gap-10 px-5 py-16 md:grid-cols-[1.1fr_0.9fr] md:px-8 md:py-24">
          <Reveal>
            <p className="kicker">
              <Sparkles className="h-3.5 w-3.5" />
              Nosotros
            </p>
            <h1 className="display max-w-4xl text-4xl md:text-6xl">
              Soluciones digitales con creatividad
            </h1>
            <p className="mt-5 max-w-2xl text-[color:var(--ink-muted)]">
              En Apiyam diseñamos sitios web de alto impacto, creamos bots inteligentes y
              desarrollamos estrategias digitales que venden. No solo construimos
              plataformas: creamos experiencias que enamoran, automatizan procesos y
              convierten visitas en clientes.
            </p>
          </Reveal>
          <Reveal delay={80}>
            <div className="media-frame border-2 border-[color:var(--accent)]">
              <Image
                src="/images/gen-apiyam-origin.jpg"
                alt="Creatividad y código en Apiyam"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 42vw"
                priority
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section bg-[color:var(--navy-900)]">
        <div className="section-inner grid gap-6 md:grid-cols-2">
          <Reveal>
            <article className="panel flex h-full flex-col justify-between p-7">
              <div>
                <div className="mb-4 flex items-center gap-3">
                  <span className="icon-chip">
                    <Target className="h-4 w-4" />
                  </span>
                  <h2 className="font-[family-name:var(--font-display)] text-2xl text-[color:var(--ink)]">
                    Nuestra misión
                  </h2>
                </div>
                <p className="text-sm leading-relaxed text-[color:var(--ink-muted)]">
                  Impulsar el crecimiento de empresas a través de soluciones digitales
                  innovadoras que integren diseño web de alto rendimiento, automatización
                  con inteligencia artificial y estrategias efectivas de ventas.
                </p>
              </div>
              <div className="mt-6 relative h-44 w-full overflow-hidden">
                <Image
                  src="/images/gen-web-design.jpg"
                  alt="Diseño web de alto rendimiento"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 45vw"
                />
              </div>
            </article>
          </Reveal>
          <Reveal delay={100}>
            <article className="panel-sky flex h-full flex-col justify-between p-7">
              <div>
                <div className="mb-4 flex items-center gap-3">
                  <span className="icon-chip-warm">
                    <Compass className="h-4 w-4" />
                  </span>
                  <h2 className="font-[family-name:var(--font-display)] text-2xl text-[color:var(--ink)]">
                    Nuestra visión
                  </h2>
                </div>
                <p className="text-sm leading-relaxed text-[color:var(--ink-muted)]">
                  Ser empresa líder en desarrollo digital, reconocida por revolucionar la
                  forma en que los negocios venden y se conectan con sus audiencias.
                </p>
              </div>
              <div className="mt-6 relative h-44 w-full overflow-hidden">
                <Image
                  src="/images/gen-crm-seo.jpg"
                  alt="Crecimiento y estrategia digital"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 45vw"
                />
              </div>
            </article>
          </Reveal>
        </div>
      </section>

      <section className="section !pt-0 bg-[color:var(--navy-900)]">
        <div className="section-inner">
          <Reveal>
            <p className="kicker">ABC digital</p>
            <h2 className="display text-3xl md:text-5xl">
              Conoce nuestro ABC digital
            </h2>
          </Reveal>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {abc.map((item, i) => {
              const Icon = item.Icon;
              return (
                <Reveal key={item.title} delay={i * 80}>
                  <article className={`${item.tone} border-t-4 border-t-[color:var(--accent)] p-6`}>
                    <span className="icon-chip mb-4">
                      <Icon className="h-4 w-4" />
                    </span>
                    <h3 className="text-lg font-semibold text-[color:var(--ink)]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-[color:var(--ink-muted)]">{item.text}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section !pt-0 bg-[color:var(--navy-900)]">
        <div className="section-inner grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal>
            <p className="kicker">Origen</p>
            <h2 className="display text-3xl md:text-5xl">¿Cómo nace Apiyam?</h2>
            <div className="mt-5 space-y-4 text-sm leading-relaxed text-[color:var(--ink-muted)] md:text-base">
              <p>
                Apiyam nació de una conversación con café en mano, compartida con mi
                novia, compañera de vida y socia creativa, mientras nuestras ninfas
                (aves) descansaban en nuestros hombros y una de ellas, Yam, nos
                deleitaba con su canto.
              </p>
              <p>
                El nombre resume nuestra esencia.{" "}
                <strong className="text-[color:var(--ink)]">API</strong> conecta sistemas
                distintos para un mismo objetivo.{" "}
                <strong className="text-[color:var(--ink)]">Yam</strong>, en honor a
                nuestra ninfa, representa inspiración, creatividad y libertad.
              </p>
              <p>
                Creamos sitios, automatizaciones y sistemas digitales accesibles,
                inteligentes y con propósito — para que también emprendas el vuelo hacia
                el éxito.
              </p>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="panel-ink overflow-hidden">
              <div className="relative h-52 w-full">
                <Image
                  src="/images/hero-tech.jpg"
                  alt="Ingeniería de software Apiyam"
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>
              <div className="relative z-[1] p-8">
                <div className="flex items-center gap-4">
                  <Image
                    src="/logo.jpg"
                    alt="Yam — Apiyam"
                    width={52}
                    height={52}
                    className="h-13 w-13 rounded-full object-cover ring-2 ring-[color:var(--warm)]"
                  />
                  <div>
                    <p className="text-xs tracking-[0.18em] text-[#f5d08a] uppercase">
                      Fernando Gabriel · CEO Apiyam
                    </p>
                    <p className="mt-1 font-[family-name:var(--font-display)] text-xl text-white">
                      Desarrollador fullstack
                    </p>
                  </div>
                </div>
                <p className="mt-3 text-sm text-white/85">
                  Más de 10 años de experiencia y experto en automatizaciones.
                </p>
                <div className="mt-6 grid grid-cols-3 gap-3">
                  {stats.map((s) => (
                    <div key={s.label} className="bg-white/10 px-3 py-3 text-center">
                      <p className="font-[family-name:var(--font-display)] text-xl text-white">
                        {s.value}
                      </p>
                      <p className="mt-0.5 text-[11px] text-white/75">{s.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section band-code bg-[color:var(--band-ink)]">
        <div className="section-inner text-center">
          <Reveal>
            <h2 className="display display-on-dark text-3xl md:text-4xl">
              ¿Listo para el siguiente nivel?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-white/85">
              Construyamos juntos la tecnología que impulse tus ventas y ahorre horas de operación.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
              <Link href="/contacto" className="btn-ghost-light">
                Hablemos
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
