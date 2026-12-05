import { createFileRoute } from "@tanstack/react-router";

import { CtaButton, NativeVideo } from "@/components/samra/atoms";
import logoAsset from "@/assets/logo-samra.webp.asset.json";
import gabrielRetrato from "@/assets/gabriel-samra-retrato.webp.asset.json";
import cursoBalayageAvanzado from "@/assets/curso-balayage-avanzado.webp.asset.json";
import cursoCorreccionColor from "@/assets/curso-correccion-color.webp.asset.json";
import cursoDominaFormulas from "@/assets/curso-domina-formulas.webp.asset.json";
import cursoCorte360 from "@/assets/curso-corte-360.webp.asset.json";
import cursoBalayageFreeHands from "@/assets/curso-balayage-free-hands.webp.asset.json";
import glowContrast from "@/assets/glow-contrast.webp.asset.json";
import blondContour from "@/assets/blond-contour.webp.asset.json";
import softBrunette from "@/assets/soft-brunette.asset.json";
import shadowBalayage from "@/assets/shadow-balayage.asset.json";
import tonosCobrizos from "@/assets/tonos-cobrizos.webp.asset.json";
import falsoCrecimiento from "@/assets/falso-crecimiento.webp.asset.json";
import testimonio1 from "@/assets/testimonio-1.mp4.asset.json";
import testimonio1Poster from "@/assets/testimonio-1-poster.webp.asset.json";
import testimonio2 from "@/assets/testimonio-2.mp4.asset.json";
import testimonio2Poster from "@/assets/testimonio-2-poster.webp.asset.json";
import testimonio3 from "@/assets/testimonio-3.mp4.asset.json";
import testimonio3Poster from "@/assets/testimonio-3-poster.webp.asset.json";
import testimonio4 from "@/assets/testimonio-4.mp4.asset.json";
import testimonio4Poster from "@/assets/testimonio-4-poster.webp.asset.json";

const CHECKOUT = "https://link.thesamraacademy.com/academia-samra-pg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Paquete 5 Cursos | Academia Samra por $897" },
      {
        name: "description",
        content:
          "5 cursos avanzados de Gabriel Samra, el Rey del Balayage: +85 clases prácticas, certificado y 1 año de acceso. De $485 por solo $897.",
      },
      { property: "og:title", content: "Paquete 5 Cursos | Academia Samra por $897" },
      {
        property: "og:description",
        content:
          "+85 clases prácticas con modelos reales, certificado de conclusión y 1 año de acceso. De $485 por solo $897.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cinzel:wght@700&family=Barlow+Condensed:wght@600;700&family=Barlow:wght@400;600&display=swap",
      },
      { rel: "preload", as: "image", href: glowContrast.url, type: "image/webp", fetchPriority: "high" },
    ],
  }),
  component: PaquetePage,
});

const cursos = [
  {
    name: "Balayage Avanzado",
    clases: "24 clases prácticas",
    logo: cursoBalayageAvanzado.url,
    desc: "Mechas perfectas, sin manchas y con luminosidad natural en cualquier base.",
    checkout: "https://pay.hotmart.com/Y97547746E?off=uibztp77",
  },
  {
    name: "Corrección de Color",
    clases: "30 clases prácticas",
    logo: cursoCorreccionColor.url,
    desc: "Rescata cabellos dañados, elimina fondos indeseados y cobra por resolver.",
    checkout: "https://pay.hotmart.com/P99899331X?off=7xq42b6h",
  },
  {
    name: "El Arte de Formular",
    clases: "10 clases prácticas",
    logo: cursoDominaFormulas.url,
    desc: "Deja de adivinar: fórmulas exactas para el tono que la clienta pidió.",
    checkout: "https://pay.hotmart.com/S107223464Y?off=8ew7utxu",
  },
  {
    name: "Corte Femenino 360",
    clases: "24 clases prácticas",
    logo: cursoCorte360.url,
    desc: "Cortes con movimiento y estructura que valorizan cada color.",
    checkout: "https://pay.hotmart.com/W107215159K?off=1m6mixzk",
  },
  {
    name: "Balayage Free Hands",
    clases: "12 clases prácticas",
    logo: cursoBalayageFreeHands.url,
    desc: "La técnica a mano libre del Rey del Balayage, paso a passo.",
    checkout: "https://pay.hotmart.com/W107223690N?off=gxx0ww8s",
  },
];

const nativos = [
  { src: testimonio1.url, poster: testimonio1Poster.url, label: "Alumna verificada" },
  { src: testimonio2.url, poster: testimonio2Poster.url, label: "Alumna verificada" },
  { src: testimonio3.url, poster: testimonio3Poster.url, label: "Alumna verificada" },
  { src: testimonio4.url, poster: testimonio4Poster.url, label: "Alumna verificada" },
];

const antesDespues = [
  { src: glowContrast.url, label: "Glow Contrast" },
  { src: blondContour.url, label: "Blond Contour" },
  { src: softBrunette.url, label: "Soft Brunette" },
  { src: shadowBalayage.url, label: "Shadow Balayage" },
  { src: tonosCobrizos.url, label: "Tonos Cobrizos" },
  { src: falsoCrecimiento.url, label: "Falso Crecimiento" },
];

const incluye = [
  "+85 videoclases prácticas con modelos reales",
  "Fórmulas exactas, diagnóstico y corrección paso a paso",
  "Certificado de conclusión de cada curso",
  "1 año completo de acceso en app, celular y computadora",
  "Actualizaciones y nuevas clases sin costo extra",
  "Comunidad de más de 20,000 Estilistas",
];

const garantias = [
  {
    icon: "lock" as const,
    title: "Pago seguro y privado",
    text: "Todos los pagos se realizan a través de Hotmart o Stripe. Tu inversión es segura y privada. No compartimos ninguno de tus datos y tu información estará completamente protegida.",
  },
  {
    icon: "device" as const,
    title: "Acceso 24 h · 1 año completo",
    text: "Los cursos están disponibles para que los veas cuando quieras, en computadora, celular o aplicación, las veces que necesites, durante 1 año completo.",
  },
  {
    icon: "shield" as const,
    title: "Garantía de 7 días",
    text: "Tienes 7 días de garantía incondicional para revisar cada detalle de los cursos. Si no quedas satisfecha durante ese período, te devolvemos el 100% de tu inversión.",
  },
];

function GuaranteeIcon({ name }: { name: "lock" | "device" | "shield" }) {
  const common = {
    width: 26,
    height: 26,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };
  if (name === "lock") {
    return (
      <svg {...common}>
        <rect x="4" y="10" width="16" height="10" rx="2" />
        <path d="M8 10V7a4 4 0 1 1 8 0v3" />
        <circle cx="12" cy="15" r="1.4" />
      </svg>
    );
  }
  if (name === "device") {
    return (
      <svg {...common}>
        <rect x="2" y="4" width="14" height="10" rx="1.5" />
        <path d="M2 18h11" />
        <rect x="16" y="9" width="6" height="11" rx="1.5" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="M12 3l7 3v5.5c0 4.4-3 8.1-7 9.5-4-1.4-7-5.1-7-9.5V6l7-3z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  );
}


const stats = [
  { n: "+20.000", l: "Estilistas formadas" },
  { n: "+85", l: "Clases prácticas" },
  { n: "4.8", l: "Valoración promedio" },
  { n: "+12", l: "Países" },
];

const marqueeItems = [
  "Rey del Balayage",
  "2x Oscar del Balayage",
  "Embajador Global TRUSS",
  "Certificado incluido",
  "1 año de acceso",
  "Garantía de 7 días",
  "+20.000 alumnas",
];

function Stars({ tone = "gold" }: { tone?: "gold" | "dark" }) {
  return (
    <span
      aria-hidden
      className={`text-sm tracking-[0.3em] ${tone === "gold" ? "text-gold" : "text-gold-deep"}`}
    >
      ★★★★★
    </span>
  );
}

function Kicker({ children, tone = "gold" }: { children: string; tone?: "gold" | "dark" }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 font-condensed text-[0.68rem] font-semibold uppercase tracking-[0.32em] ${
        tone === "gold"
          ? "border-gold/35 bg-gold/8 text-gold"
          : "border-paper-border bg-gold-deep/8 text-gold-deep"
      }`}
    >
      {children}
    </span>
  );
}

function Title({
  children,
  className = "",
  as: Tag = "h2",
}: {
  children: React.ReactNode;
  className?: string;
  as?: "h1" | "h2";
}) {
  return (
    <Tag
      className={`font-display font-bold uppercase leading-[1.12] tracking-[0.01em] text-balance ${className}`}
    >
      {children}
    </Tag>
  );
}

function TopBar() {
  return (
    <header className="sticky top-0 z-50 border-b border-gold/15 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
        <img src={logoAsset.url} alt="Academia Samra" width={180} height={54} decoding="async" className="h-8 w-auto sm:h-9" />
        <div className="hidden items-center gap-6 font-condensed text-xs uppercase tracking-[0.24em] text-muted-foreground md:flex">
          <a className="transition-colors hover:text-gold" href="#cursos">
            Cursos
          </a>
          <a className="transition-colors hover:text-gold" href="#resultados">
            Resultados
          </a>
          <a className="transition-colors hover:text-gold" href="#instructor">
            Instructor
          </a>
        </div>
        <a
          href={CHECKOUT}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-sm bg-gold-gradient px-5 py-2.5 font-condensed text-xs font-bold uppercase tracking-[0.18em] text-primary-foreground transition-transform hover:scale-[1.03]"
        >
          Quiero el paquete
        </a>
      </div>
    </header>
  );
}

function GoldDivider() {
  return (
    <div aria-hidden className="mx-auto h-px w-full max-w-6xl hairline-gold" />
  );
}

function Marquee() {
  const items = [...marqueeItems, ...marqueeItems];
  return (
    <div className="relative overflow-hidden border-y border-gold/15 bg-card/40 py-3">
      <div className="marquee-track flex w-max items-center gap-10 whitespace-nowrap">
        {items.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="flex items-center gap-10 font-condensed text-xs uppercase tracking-[0.3em] text-muted-foreground"
          >
            {item}
            <span aria-hidden className="text-gold">
              ✦
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

function PriceCard({ tone = "dark" }: { tone?: "dark" | "paper" }) {
  const dark = tone === "dark";
  return (
    <div
      className={`relative overflow-hidden rounded-lg p-8 sm:p-10 ${
        dark ? "card-lux" : "border border-paper-border bg-paper shadow-xl"
      }`}
    >
      <div className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full bg-gold/20 blur-3xl" />
      <div className="relative">
        <p
          className={`font-condensed text-xs uppercase tracking-[0.3em] ${
            dark ? "text-muted-foreground" : "text-paper-muted"
          }`}
        >
          Paquete completo · 5 cursos
        </p>
        <div className="mt-5 flex items-end gap-4">
          <span
            className={`font-condensed text-xl uppercase tracking-[0.18em] line-through ${
              dark ? "text-muted-foreground" : "text-paper-muted"
            }`}
          >
            $485
          </span>
          <span
            className={`font-display text-6xl font-bold leading-none ${
              dark ? "text-gold-gradient" : "text-gold-deep"
            }`}
          >
            $897
          </span>
        </div>
        <ul className="mt-8 space-y-3">
          {incluye.map((i) => (
            <li
              key={i}
              className={`flex items-start gap-3 text-sm leading-relaxed sm:text-base ${
                dark ? "text-muted-foreground" : "text-paper-muted"
              }`}
            >
              <span aria-hidden className={dark ? "text-gold" : "text-gold-deep"}>
                ✦
              </span>
              {i}
            </li>
          ))}
        </ul>
        <CtaButton className="mt-9" href={CHECKOUT} sub="Acceso inmediato · Garantía de 7 días">
          Aprovechar el acceso ahora
        </CtaButton>
      </div>
    </div>
  );
}

function PaquetePage() {
  return (
    <main className="bg-background">
      <TopBar />

      {/* Hero */}
      <section className="relative overflow-hidden bg-aurora px-5 pb-16 pt-14 sm:px-8 lg:pb-24 lg:pt-20">
        <div className="pointer-events-none absolute inset-0 texture-grid" />
        <div className="pointer-events-none absolute inset-0 noise-overlay" />
        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="text-center lg:text-left">
            <Kicker>Paquete de 5 cursos</Kicker>
            <Title
              as="h1"
              className="mt-6 text-[1.7rem] text-foreground sm:text-[2.05rem] lg:text-[2.35rem]"
            >
              Técnicas avanzadas para Estilistas
              <span className="mt-2 block text-gold-gradient">con el Rey del Balayage</span>
            </Title>
            <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base lg:mx-0">
              Más de 20,000 Estilistas ya evolucionan su técnica y transforman su carrera con la
              Academia Samra.
            </p>
            <div className="mt-6 flex flex-col items-center gap-2 lg:items-start">
              <Stars />
              <p className="font-condensed text-[0.7rem] uppercase tracking-[0.22em] text-muted-foreground">
                4.8 · Más de 20,000 estudiantes
              </p>
            </div>
            <div className="mt-7 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <a
                href={CHECKOUT}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex w-full items-center justify-center overflow-hidden whitespace-nowrap rounded-sm bg-gold-gradient px-6 py-3.5 font-condensed text-sm font-bold uppercase tracking-[0.1em] text-primary-foreground transition-transform hover:scale-[1.02] sm:w-auto"
                style={{ boxShadow: "var(--shadow-gold)" }}
              >
                Quiero el paquete por $897
              </a>
              <a
                href="#cursos"
                className="inline-flex w-full items-center justify-center whitespace-nowrap rounded-sm border border-gold/40 px-6 py-3.5 font-condensed text-sm font-bold uppercase tracking-[0.1em] text-gold transition-colors hover:bg-gold/10 sm:w-auto"
              >
                Ver los 5 cursos
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="pointer-events-none absolute -inset-8 rounded-full bg-gold/12 blur-3xl" />
            <div className="relative grid grid-cols-2 items-start gap-4 sm:gap-5">
              <figure className="relative overflow-hidden rounded-lg border border-gold/25">
                <img
                  src={glowContrast.url}
                  alt="Resultado de balayage con contraste luminoso"
                  width={620}
                  height={775}
                  loading="eager"
                  fetchPriority="high"
                  decoding="sync"
                  className="aspect-[4/5] w-full object-cover object-center"
                />
              </figure>
              <figure className="relative mt-6 overflow-hidden rounded-lg border border-gold/25 sm:mt-10">
                <img
                  src={blondContour.url}
                  alt="Resultado de rubio contorneado"
                  width={620}
                  height={775}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/5] w-full object-cover object-center"
                />
              </figure>
              <div className="col-span-2 flex items-center gap-4 rounded-lg card-lux px-5 py-4">
                <img src={logoAsset.url} alt="" width={180} height={54} loading="lazy" decoding="async" className="h-9 w-auto" />
                <p className="font-condensed text-xs uppercase leading-snug tracking-[0.2em] text-muted-foreground">
                  +85 clases · certificado · 1 año de acceso
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      <Marquee />

      <GoldDivider />

      {/* Stats */}
      <section className="bg-aurora-soft px-5 py-12 sm:px-8">
        <div className="mx-auto grid w-full max-w-6xl grid-cols-2 gap-6 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.l} className="rounded-lg card-lux px-6 py-7 text-center">
              <p className="font-display text-3xl font-bold text-gold-gradient sm:text-4xl">{s.n}</p>
              <p className="mt-2 font-condensed text-[0.7rem] uppercase tracking-[0.24em] text-muted-foreground">
                {s.l}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Cursos — fondo claro, cards oscuros */}
      <section id="cursos" className="relative overflow-hidden bg-paper-glow px-5 py-20 text-paper-foreground sm:px-8 lg:py-28">
        <div className="pointer-events-none absolute inset-0 texture-dots opacity-20" />
        <div className="relative mx-auto w-full max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <Kicker tone="dark">Los 5 cursos</Kicker>
            <Title className="mt-6 text-[1.75rem] text-paper-foreground sm:text-[2.2rem] lg:text-[2.6rem]">
              El playbook técnico de más de 15 años de experiencia
            </Title>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {cursos.map((curso) => (
              <article
                key={curso.name}
                className="group flex flex-col overflow-hidden rounded-lg card-lux card-lux-hover"
              >
                <a
                  href={curso.checkout}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-card/60 p-8"
                >
                  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_50%,oklch(0.82_0.11_85/22%),transparent_70%)]" />
                  <img
                    src={curso.logo}
                    alt={`Curso ${curso.name} de Gabriel Samra`}
                    width={360}
                    height={225}
                    loading="lazy"
                    decoding="async"
                    sizes="(min-width: 1024px) 320px, (min-width: 640px) 45vw, 90vw"
                    className="relative max-h-full w-auto object-contain transition-transform duration-500 group-hover:scale-105"
                  />
                </a>
                <div className="flex flex-1 flex-col gap-2 border-t border-gold/15 px-6 py-6">
                  <h3 className="font-display text-lg font-bold uppercase tracking-[0.05em] text-gold">
                    {curso.name}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{curso.desc}</p>
                  <div className="mt-auto flex items-center justify-between pt-5">
                    <span className="font-condensed text-xs uppercase tracking-[0.2em] text-muted-foreground">
                      {curso.clases}
                    </span>
                    <span className="font-display text-xl font-bold text-gold-light">$297</span>
                  </div>
                  <a
                    href={curso.checkout}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex w-full items-center justify-center rounded-sm border border-gold/40 bg-gold/5 px-5 py-3 font-condensed text-xs font-bold uppercase tracking-[0.14em] text-gold transition-colors hover:bg-gold hover:text-primary-foreground"
                  >
                    Comprar este curso
                  </a>
                </div>
              </article>
            ))}
            <div className="relative">
              <div
                aria-hidden
                className="pointer-events-none absolute -inset-4 rounded-2xl pulse-halo"
              />
              <article className="relative flex h-full flex-col items-center justify-center gap-4 overflow-hidden rounded-lg card-lux p-8 text-center">
                <span className="absolute left-1/2 top-0 -translate-x-1/2 rounded-b-sm bg-gold-gradient px-4 py-1 font-condensed text-[0.62rem] font-bold uppercase tracking-[0.24em] text-primary-foreground">
                  Mejor valor
                </span>
                <p className="mt-4 font-condensed text-xs uppercase tracking-[0.28em] text-gold">
                  Los 5 juntos
                </p>
                <div className="flex items-end justify-center gap-3">
                  <span className="font-condensed text-lg uppercase tracking-[0.14em] text-muted-foreground line-through">
                    $485
                  </span>
                  <span className="font-display text-5xl font-bold leading-none text-gold-gradient">
                    $897
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">
                  +85 clases prácticas · 1 año de acceso · certificado
                </p>
                <a
                  href={CHECKOUT}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex w-full items-center justify-center overflow-hidden rounded-sm bg-gold-gradient px-5 py-3.5 font-condensed text-sm font-bold uppercase tracking-[0.12em] text-primary-foreground transition-transform hover:scale-[1.02]"
                  style={{ boxShadow: "var(--shadow-gold)" }}
                >
                  Quiero el paquete
                </a>
              </article>
            </div>

          </div>
        </div>
      </section>

      {/* Oferta — sección oscura */}
      <section className="section-deferred relative overflow-hidden bg-aurora px-5 py-20 text-foreground sm:px-8 lg:py-28">
        <div className="pointer-events-none absolute inset-0 texture-dots" />
        <div className="relative mx-auto w-full max-w-6xl">
          <div className="flex justify-center">
            <Kicker>La oferta</Kicker>
          </div>

          <div className="mt-10 grid items-center gap-14 lg:grid-cols-2">
            <div>
              <Title className="text-[1.75rem] text-foreground sm:text-[2.2rem] lg:text-[2.75rem]">
                Los 5 cursos juntos por solo <span className="text-gold-gradient">$897</span>
              </Title>
              <p className="mt-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
                ¿Estás lista para dominar las técnicas avanzadas como Estilista? El paquete de
                Gabriel Samra demuestra detalladamente cada paso en videoclases prácticas con
                modelos reales y explicaciones claras. Obtén acceso anual a más de 85 clases con
                certificado de conclusión.
              </p>
            </div>
            <PriceCard tone="dark" />
          </div>
        </div>
      </section>

      {/* Antes y después */}
      <section className="section-deferred bg-paper-glow px-5 py-20 text-paper-foreground sm:px-8 lg:py-28">
        <div className="mx-auto w-full max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <Kicker tone="dark">Antes y después</Kicker>
            <Title className="mt-6 text-[1.75rem] sm:text-[2.2rem] lg:text-[2.6rem]">
              Las técnicas que vas a dominar, en resultados reales
            </Title>
          </div>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {antesDespues.map((a) => (
              <figure
                key={a.label}
                className="group overflow-hidden rounded-lg border border-paper-border bg-paper shadow-sm"
              >
                <div className="aspect-square w-full overflow-hidden">
                  <img
                    src={a.src}
                    alt={`${a.label} — antes y después`}
                    width={640}
                    height={640}
                    loading="lazy"
                    decoding="async"
                    sizes="(min-width: 1024px) 352px, (min-width: 640px) 45vw, calc(100vw - 40px)"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <figcaption className="border-t border-paper-border px-5 py-4 font-display text-sm font-bold uppercase tracking-[0.12em] text-gold-deep">
                  {a.label}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Resultados / testimonios */}
      <section
        id="resultados"
        className="section-deferred relative overflow-hidden bg-aurora px-5 py-20 sm:px-8 lg:py-28"
      >
        <div className="relative mx-auto w-full max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <Kicker>Alumnas reales</Kicker>
            <Title className="mt-6 text-[1.75rem] text-foreground sm:text-[2.2rem] lg:text-[2.6rem]">
              4.8 de valoración promedio de más de 20,000 Estilistas en más de 10 países
            </Title>
            <div className="mt-5 flex justify-center">
              <Stars />
            </div>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {nativos.map((v) => (
              <NativeVideo key={v.src} src={v.src} poster={v.poster} label={v.label} hideLabel />
            ))}
          </div>

        </div>
      </section>

      <GoldDivider />

      {/* Instructor */}
      <section
        id="instructor"
        className="section-deferred relative overflow-hidden bg-aurora-soft px-5 py-20 sm:px-8 lg:py-28"
      >
        <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="relative">
            <div className="pointer-events-none absolute -inset-6 rounded-full bg-gold/12 blur-3xl" />
            <img
              src={gabrielRetrato.url}
              alt="Gabriel Samra, el Rey del Balayage"
              width={640}
              height={800}
              loading="lazy"
              decoding="async"
              sizes="(min-width: 1024px) 500px, calc(100vw - 40px)"
              className="relative h-full w-full rounded-lg border border-gold/25 object-cover"
            />
          </div>

          <div>
            <Kicker>Tu instructor</Kicker>
            <Title className="mt-6 text-[2rem] text-foreground sm:text-[2.5rem]">
              Gabriel Samra
            </Title>
            <p className="mt-5 font-condensed text-sm uppercase tracking-[0.18em] text-gold">
              El Rey del Balayage · 2x Ganador del Oscar del Balayage · Dueño de 3 salones en 2
              países
            </p>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
              Gabriel Samra construyó su carrera con más de 15 años de enfoque técnico absoluto. Hoy
              cobra $500 por Balayage en Miami, tiene lista de espera de meses en sus salones, es el
              único latino en ganar DOS VECES el Oscar del Balayage y es Embajador Global de TRUSS
              Professional. Su Academia ha capacitado a más de 20,000 Estilistas en más de 12
              países.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {[
                { n: "$500", l: "por Balayage en Miami" },
                { n: "3", l: "salones en 2 países" },
                { n: "15+", l: "años de carrera" },
              ].map((b) => (
                <div key={b.l} className="rounded-lg card-lux px-5 py-5">
                  <p className="font-display text-2xl font-bold text-gold-gradient">{b.n}</p>
                  <p className="mt-1 font-condensed text-[0.68rem] uppercase tracking-[0.2em] text-muted-foreground">
                    {b.l}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Garantías */}
      <section className="section-deferred bg-paper px-5 py-20 text-paper-foreground sm:px-8 lg:py-28">
        <div className="mx-auto w-full max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <Kicker tone="dark">Compra protegida</Kicker>
            <Title className="mt-6 text-[1.75rem] sm:text-[2.2rem] lg:text-[2.6rem]">
              Tu inversión, protegida
            </Title>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {garantias.map((g) => (
              <div
                key={g.title}
                className="group relative overflow-hidden rounded-lg border border-paper-border bg-paper p-8 shadow-[0_18px_50px_-35px_oklch(0.4_0.05_70/70%)] transition-all duration-300 hover:-translate-y-1 hover:border-gold-deep/60 hover:shadow-[0_28px_60px_-30px_oklch(0.62_0.12_66/50%)]"
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gold-gradient"
                />
                <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-gold-gradient text-primary-foreground shadow-[0_12px_30px_-12px_oklch(0.62_0.12_66/80%)]">
                  <GuaranteeIcon name={g.icon} />
                </span>
                <h3 className="mt-5 font-display text-base font-bold uppercase tracking-[0.08em]">
                  {g.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-paper-muted">{g.text}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* CTA final */}
      <section
        id="oferta-checkout"
        className="section-deferred relative overflow-hidden bg-aurora px-5 py-20 sm:px-8 lg:py-28"
      >
        <div className="pointer-events-none absolute inset-0 texture-dots" />
        <div className="relative mx-auto grid w-full max-w-5xl items-center gap-12 lg:grid-cols-2">
          <div className="text-center lg:text-left">
            <Kicker>Última llamada</Kicker>
            <Title className="mt-6 text-[1.9rem] text-foreground sm:text-[2.4rem]">
              Empieza hoy y cobra como el <span className="text-gold-gradient">nivel avanzado</span>{" "}
              que vas a dominar
            </Title>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
              Acceso inmediato a los 5 cursos, certificado de conclusión y 1 año completo para ver
              las clases cuando quieras. Con garantía incondicional de 7 días.
            </p>
          </div>
          <div className="relative">
            <div aria-hidden className="pointer-events-none absolute -inset-5 rounded-3xl pulse-halo" />
            <div className="relative">
              <PriceCard />
            </div>
          </div>

        </div>
      </section>

      <footer className="border-t border-gold/15 bg-background px-5 py-10 text-center sm:px-8">
        <img
          src={logoAsset.url}
          alt="Academia Samra"
          width={180}
          height={54}
          loading="lazy"
          decoding="async"
          className="mx-auto h-auto w-28 opacity-80"
        />
        <p className="mt-4 font-condensed text-xs uppercase tracking-[0.24em] text-muted-foreground">
          © {new Date().getFullYear()} Academia Samra · Todos los derechos reservados
        </p>
      </footer>
    </main>
  );
}
