import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  CheckCircle2,
  Code2,
  Compass,
  Gauge,
  HeartHandshake,
  Layers,
  MessageCircle,
  Palette,
  Plug,
  Rocket,
  Search,
  Smartphone,
  Sparkles,
  TrendingUp,
  UserPlus,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/Hero";
import { Reveal } from "@/components/Reveal";
import { ServiceIcon } from "@/components/ServiceIcon";
import { servicesList } from "@/lib/services";
import { whatsappHref } from "@/lib/site";

const webFeatures = [
  {
    title: "Diseño personalizado",
    text: "Un diseño único que refleja la identidad de tu negocio y atrae a tus clientes ideales.",
    image: "/images/gen-web-design.jpg",
    tone: "panel",
    objectPosition: "object-center",
    Icon: Palette,
    warm: false,
  },
  {
    title: "Optimización para móviles",
    text: "Tu sitio será completamente funcional en cualquier dispositivo y accesible desde cualquier lugar.",
    image: "/images/gen-custom-app.jpg",
    tone: "panel-soft",
    objectPosition: "object-center",
    Icon: Smartphone,
    warm: true,
  },
  {
    title: "Velocidad y rendimiento",
    text: "Páginas rápidas que mejoran la experiencia del usuario y favorecen tu posicionamiento.",
    image: "/images/gen-ai-automation.jpg",
    tone: "panel-sky",
    objectPosition: "object-center",
    Icon: Gauge,
    warm: true,
  },
  {
    title: "SEO integrado",
    text: "Aseguramos que tu sitio sea fácilmente encontrado en los motores de búsqueda.",
    image: "/images/gen-crm-seo.jpg",
    tone: "panel",
    objectPosition: "object-center",
    Icon: Search,
    warm: false,
  },
];

const botFeatures = [
  {
    title: "Atención 24/7 sin esfuerzo",
    text: "Responde consultas automáticamente, incluso fuera del horario laboral.",
    Icon: Bot,
  },
  {
    title: "Integración con terceros",
    text: "CRM, WhatsApp Business API, formularios, calendarios y más.",
    Icon: Plug,
  },
  {
    title: "Captación de leads",
    text: "Tus bots capturan nombre, teléfono y necesidades listos para convertir.",
    Icon: UserPlus,
  },
  {
    title: "Más conversiones",
    text: "Guía al usuario hacia comprar, registrarse o contactar.",
    Icon: TrendingUp,
  },
  {
    title: "Experiencia a medida",
    text: "Lenguaje adaptado a tu marca y flujos optimizados a tus objetivos.",
    Icon: Sparkles,
  },
  {
    title: "Mejor experiencia",
    text: "Respuestas rápidas y disponibilidad total generan confianza desde el primer mensaje.",
    Icon: HeartHandshake,
  },
];

const steps = [
  {
    n: "01",
    title: "Conexión",
    text: "Nos reunimos contigo para entender tus necesidades, metas y visión del proyecto.",
    tone: "panel-ink",
    Icon: HeartHandshake,
  },
  {
    n: "02",
    title: "Análisis",
    text: "Estudiamos tu negocio y definimos la mejor estrategia tecnológica para tu idea.",
    tone: "panel-teal",
    Icon: Compass,
  },
  {
    n: "03",
    title: "Diseño y programación",
    text: "Creamos soluciones a medida con diseño funcional y código de alta calidad.",
    tone: "panel-soft",
    Icon: Code2,
  },
  {
    n: "04",
    title: "Entrega con calidad",
    text: "Te entregamos un producto listo para impulsar tu crecimiento.",
    tone: "panel-sky",
    Icon: Rocket,
  },
];

export default function HomePage() {
  return (
    <>
      <Hero />

      <section className="section bg-[color:var(--navy-900)]">
        <div className="section-inner">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="kicker">
                  <Sparkles className="h-3.5 w-3.5" />
                  Servicios especializados
                </p>
                <h2 className="display max-w-3xl text-3xl md:text-5xl">
                  Soluciones para cada etapa de tu negocio
                </h2>
              </div>
              <Link href="/servicios" className="btn-ghost !min-w-0 !py-2.5 !px-4 text-sm">
                Ver todos
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {servicesList.map((service, i) => (
              <Reveal key={service.slug} delay={i * 55}>
                <Link
                  href={`/servicios/${service.slug}`}
                  className={`${service.tone} group flex h-full flex-col overflow-hidden transition hover:-translate-y-1`}
                >
                  <div className="relative h-44 w-full overflow-hidden">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className={`object-cover transition duration-500 group-hover:scale-105 ${
                        service.objectPosition ?? "object-center"
                      }`}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <span className="absolute left-3 top-3 bg-[color:var(--band-ink)]/90 px-2.5 py-1 text-[10px] font-bold tracking-[0.16em] text-[#f5d08a] uppercase">
                      {service.kicker}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex items-center gap-3">
                        <span className={i % 2 === 1 ? "icon-chip-warm" : "icon-chip"}>
                          <ServiceIcon name={service.icon} className="h-4 w-4" />
                        </span>
                        <h3 className="font-[family-name:var(--font-display)] text-lg text-[color:var(--ink)]">
                          {service.title}
                        </h3>
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-[color:var(--ink-muted)]">
                        {service.shortDescription}
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold tracking-wide text-[color:var(--accent)] uppercase transition-all group-hover:gap-2.5">
                      Ver servicio
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-[color:var(--band-soft)]">
        <div className="section-inner">
          <Reveal>
            <p className="kicker">
              <Layers className="h-3.5 w-3.5" />
              Sitios web
            </p>
            <h2 className="display max-w-3xl text-3xl md:text-5xl">
              Presencia digital con impacto real
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {webFeatures.map((item, i) => {
              const Icon = item.Icon;
              return (
                <Reveal key={item.title} delay={i * 75}>
                  <article
                    className={`${item.tone} flex flex-col gap-5 p-5 sm:flex-row sm:items-center`}
                  >
                    <div className="relative h-28 w-full shrink-0 overflow-hidden sm:h-28 sm:w-28">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        className={`object-cover ${item.objectPosition}`}
                        sizes="120px"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-3">
                        <span className={item.warm ? "icon-chip-warm" : "icon-chip"}>
                          <Icon className="h-4 w-4" />
                        </span>
                        <h3 className="font-[family-name:var(--font-display)] text-lg text-[color:var(--ink)]">
                          {item.title}
                        </h3>
                      </div>
                      <p className="mt-2.5 text-sm leading-relaxed text-[color:var(--ink-muted)]">
                        {item.text}
                      </p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section band-code bg-[color:var(--band-ink)]">
        <div className="section-inner overflow-hidden">
          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <Reveal>
              <p className="kicker kicker-on-dark">
                <Bot className="h-3.5 w-3.5" />
                Automatización
              </p>
              <h2 className="display display-on-dark max-w-3xl text-3xl md:text-5xl">
                Automatiza hoy, conquista el mañana
              </h2>
              <p className="mt-4 max-w-2xl text-white/85">
                Deja que la tecnología se encargue de lo repetitivo. Responde más rápido,
                personaliza cada interacción y mantén tu negocio a la vanguardia.
              </p>
            </Reveal>
            <Reveal delay={100}>
              <div className="mx-auto max-w-md">
                <div className="media-frame border-2 border-[color:var(--warm)]">
                  <Image
                    src="/images/gen-whatsapp-bot.jpg"
                    alt="Bots de WhatsApp y flujos con inteligencia artificial"
                    fill
                    className="object-cover object-center"
                    sizes="(max-width: 1024px) 90vw, 420px"
                  />
                </div>
              </div>
            </Reveal>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {botFeatures.map((item, i) => {
              const Icon = item.Icon;
              const style =
                i % 3 === 0
                  ? "bg-[color:var(--band-teal)] text-white"
                  : i % 3 === 1
                    ? "bg-white text-[color:var(--ink)]"
                    : "bg-[color:var(--band-sky)] text-[color:var(--ink)]";
              const dark = i % 3 === 0;
              return (
                <Reveal key={item.title} delay={i * 60}>
                  <div className={`h-full p-5 ${style}`}>
                    <div className="mb-3 flex items-center gap-3">
                      <span
                        className={`inline-flex h-9 w-9 items-center justify-center ${
                          dark
                            ? "bg-white/15 text-white"
                            : "bg-[color:var(--accent)] text-white"
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <h3 className="text-base font-semibold">{item.title}</h3>
                    </div>
                    <p
                      className={`text-sm leading-relaxed ${
                        dark ? "text-white/90" : "text-[color:var(--ink-muted)]"
                      }`}
                    >
                      {item.text}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section bg-[color:var(--band-sky)]">
        <div className="section-inner grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <p className="kicker">
              <Code2 className="h-3.5 w-3.5" />
              Software a medida
            </p>
            <h2 className="display text-3xl md:text-5xl">
              En Apiyam convertimos sueños en software de alto impacto
            </h2>
            <p className="mt-4 text-[color:var(--ink-muted)]">
              ¿Tienes en mente una aplicación muy personalizada? ¿Procesos complejos?
              Hablemos y llevemos tu visión a algo digital.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-[color:var(--ink)]">
              <li className="flex items-center gap-3">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[color:var(--accent)]" />
                Satisfacción garantizada
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[color:var(--accent)]" />
                Calidad y servicio
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[color:var(--accent)]" />
                Innovación emergente
              </li>
            </ul>
          </Reveal>

          <Reveal delay={120}>
            <div className="panel float-soft mx-auto max-w-md overflow-hidden">
              <div className="media-frame !aspect-[16/10]">
                <Image
                  src="/images/gen-custom-app.jpg"
                  alt="Software empresarial multi-dispositivo Apiyam"
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 90vw, 420px"
                />
              </div>
              <div className="flex items-center justify-between gap-4 border-b border-black/8 bg-white px-6 py-4">
                <div>
                  <p className="font-[family-name:var(--font-display)] text-3xl text-[color:var(--ink)]">
                    4.9
                  </p>
                  <p className="text-xs text-[color:var(--ink-soft)]">
                    Avg. Clients Ratings
                  </p>
                </div>
                <Image
                  src="/images/rating.png"
                  alt="Valoración de clientes"
                  width={116}
                  height={22}
                  className="h-5 w-auto"
                />
              </div>
              <div className="bg-[color:var(--band-teal)] px-6 py-4 text-sm leading-relaxed text-white">
                Confianza ganada en más de 9 años de trabajo con resultados en pequeñas,
                medianas y grandes empresas.
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section bg-white">
        <div className="section-inner">
          <Reveal>
            <p className="kicker">
              <Compass className="h-3.5 w-3.5" />
              Método
            </p>
            <h2 className="display max-w-3xl text-3xl md:text-5xl">
              Expertos en tecnología, aliados de tu visión
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => {
              const Icon = step.Icon;
              const light = step.tone === "panel-soft" || step.tone === "panel-sky";
              return (
                <Reveal key={step.n} delay={i * 90}>
                  <article className={`${step.tone} h-full p-5`}>
                    <div className="relative z-[1] flex items-center justify-between">
                      <p
                        className={`font-[family-name:var(--font-display)] text-3xl ${
                          light ? "text-[color:var(--accent)]" : "text-white"
                        }`}
                      >
                        {step.n}
                      </p>
                      <Icon
                        className={`h-5 w-5 ${
                          light ? "text-[color:var(--accent)]" : "text-white/80"
                        }`}
                      />
                    </div>
                    <h3
                      className={`relative z-[1] mt-4 text-lg font-semibold ${
                        light ? "text-[color:var(--ink)]" : "text-white"
                      }`}
                    >
                      {step.title}
                    </h3>
                    <p
                      className={`relative z-[1] mt-2 text-sm ${
                        light ? "text-[color:var(--ink-muted)]" : "text-white/85"
                      }`}
                    >
                      {step.text}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section band-code bg-[color:var(--band-ink)]">
        <div className="section-inner px-2 text-center md:px-6">
          <Reveal>
            <h2 className="display display-on-dark mx-auto max-w-3xl text-3xl md:text-5xl">
              Automatiza hoy, crea tu sitio soñado, gana tiempo mañana
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-white/85">
              Nosotros te ayudamos a lograrlo. Empieza con una conversación.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp"
              >
                <MessageCircle className="h-4 w-4" />
                Escribir por WhatsApp
              </a>
              <Link href="/contacto" className="btn-ghost-light">
                Formulario de contacto
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
