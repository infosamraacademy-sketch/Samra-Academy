import { createFileRoute } from "@tanstack/react-router";
import { usePricing } from "@/lib/pricing";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { CountdownBar } from "@/components/samra/CountdownBar";
import {
  CtaButton,
  StaticSquare,
  NativeVideo,
  Eyebrow,
  Section,
  SectionTitle,
} from "@/components/samra/atoms";
import logoAsset from "@/assets/logo-samra.webp.asset.json";
import testi1 from "@/assets/testimonio-1.mp4.asset.json";
import testi2 from "@/assets/testimonio-2.mp4.asset.json";
import testi3 from "@/assets/testimonio-3.mp4.asset.json";
import testi4 from "@/assets/testimonio-4.mp4.asset.json";
import testi1Poster from "@/assets/testimonio-1-poster.webp.asset.json";
import testi2Poster from "@/assets/testimonio-2-poster.webp.asset.json";
import testi3Poster from "@/assets/testimonio-3-poster.webp.asset.json";
import testi4Poster from "@/assets/testimonio-4-poster.webp.asset.json";

import estilistaAsset from "@/assets/practica-continua.webp.asset.json";
import misionAsset from "@/assets/mi-mision.asset.json";
import appNotebookAsset from "@/assets/app-notebook.asset.json";
import gabrielAsset from "@/assets/gabriel-samra.asset.json";
import cursoBalayageAvanzado from "@/assets/curso-balayage-avanzado.webp.asset.json";
import cursoCorreccionColor from "@/assets/curso-correccion-color.webp.asset.json";
import cursoDominaFormulas from "@/assets/curso-domina-formulas.webp.asset.json";
import cursoCorte360 from "@/assets/curso-corte-360.webp.asset.json";
import cursoMaestraColorimetria from "@/assets/curso-maestra-colorimetria.webp.asset.json";
import cursoMejoresClases from "@/assets/curso-mejores-clases.webp.asset.json";
import cursoBalayageFreeHands from "@/assets/curso-balayage-free-hands.webp.asset.json";
import cursoMarketing from "@/assets/curso-marketing-estilistas.webp.asset.json";
import softBrunetteAsset from "@/assets/soft-brunette.asset.json";
import shadowBalayageAsset from "@/assets/shadow-balayage.asset.json";
import blondContourAsset from "@/assets/blond-contour.webp.asset.json";
import glowContrastAsset from "@/assets/glow-contrast.webp.asset.json";
import tonosCobrizosAsset from "@/assets/tonos-cobrizos.webp.asset.json";
import correccionColorAdAsset from "@/assets/correccion-color-ad.webp.asset.json";
import balayageFreeHandsAdAsset from "@/assets/balayage-free-hands-ad.webp.asset.json";
import falsoCrecimientoAsset from "@/assets/falso-crecimiento.webp.asset.json";


const appMockup = appNotebookAsset.url;

const estilista = estilistaAsset.url;
const logo = logoAsset.url;
const gabrielAlunas = misionAsset.url;
const gabrielSalon = gabrielAsset.url;

export const Route = createFileRoute("/academia")({
  head: () => ({
    meta: [
      { title: "Academia Samra 2.0 | Domina el Balayage con Gabriel Samra" },
      {
        name: "description",
        content:
          "Elimina la inseguridad técnica: +50 clases prácticas, 8 cursos y las 4 técnicas de balayage de Gabriel Samra. Hoy $397/año con $500 de descuento.",
      },
      { property: "og:title", content: "Academia Samra 2.0 | Domina el Balayage con Gabriel Samra" },
      {
        property: "og:description",
        content:
          "Elimina la inseguridad técnica: +50 clases prácticas, 8 cursos y las 4 técnicas de balayage de Gabriel Samra. Hoy $397/año con $500 de descuento.",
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
      // LCP: el logo del hero se descarga con máxima prioridad
      { rel: "preload", as: "image", href: logoAsset.url, fetchpriority: "high" },
    ],
  }),
  component: Landing,
});

const balayage = [
  { src: blondContourAsset.url, label: "Blond Contour", caption: "Antes y después" },
  { src: glowContrastAsset.url, label: "Glow Contrast", caption: "Antes y después" },
];

const balayageAntesDespues = [
  { src: softBrunetteAsset.url, label: "Soft Brunette", caption: "Antes y después" },
  { src: shadowBalayageAsset.url, label: "Shadow Balayage", caption: "Antes y después" },
];


const avanzadas = [
  { src: tonosCobrizosAsset.url, label: "Tonos Cobrizos" },
  { src: correccionColorAdAsset.url, label: "Corrección de Color" },
  { src: balayageFreeHandsAdAsset.url, label: "Balayage Free Hands" },
  { src: falsoCrecimientoAsset.url, label: "Falso Crecimiento" },
];

const testimonios = [
  { src: testi1.url, poster: testi1Poster.url },
  { src: testi2.url, poster: testi2Poster.url },
  { src: testi3.url, poster: testi3Poster.url },
  { src: testi4.url, poster: testi4Poster.url },
];


const cursos: { name: string; logo?: string }[] = [
  { name: "Balayage Avanzado", logo: cursoBalayageAvanzado.url },
  { name: "Corrección de Color", logo: cursoCorreccionColor.url },
  { name: "Domina las Fórmulas sin miedo", logo: cursoDominaFormulas.url },
  { name: "Corte 360 Femenino", logo: cursoCorte360.url },
  { name: "Maestra de la Colorimetría", logo: cursoMaestraColorimetria.url },
  { name: "Las mejores clases", logo: cursoMejoresClases.url },
  { name: "Balayage Free Hands", logo: cursoBalayageFreeHands.url },
  { name: "Marketing y crecimiento para Estilistas", logo: cursoMarketing.url },
];


const evolucion = [
  "Cientos de clases disponibles",
  "Técnicas explicadas paso a paso por Gabriel Samra",
  "Comunidad de alumnas con insights valiosos cada semana",
  "Certificados profesionales firmados",
  "Soporte directo del equipo",
];

const antes = [
  ["Cobra $80-120 por balayage", "Clientas siempre dicen \u201cest\u00e1 caro\u201d"],
  ["Hace 8-12 balayages por mes", "Agenda con espacios vacíos"],
  ["Tiene miedo de técnicas avanzadas", "Solo hace lo básico que aprendió hace años"],
  ["No evoluciona", "Hace los mismos servicios año tras año"],
  ["Se siente estancada", "Ve a otras estilistas creciendo y no entiende por qué"],
  ["No se posiciona como especialista", "Es \u201cuna estilista más\u201d en su ciudad"],
  ["Trabaja mucho, gana poco", "Muchas horas, poco dinero"],
  ["No sabe cómo atraer clientas premium", "Solo atrae clientas que buscan precio bajo"],
  ["Aprende mirando Instagram", "Información confusa, incompleta, sin sistema"],
];

const despues = [
  ["Cobra $200-500 por balayage", "Clientas pagan sin negociar"],
  ["Hace 20-30+ balayages por mes", "Agenda llena con lista de espera"],
  ["Domina 4 técnicas avanzadas", "Ejecuta con confianza total cualquier pedido"],
  ["Evoluciona CADA MES", "Nuevos contenidos, nuevas técnicas, nuevas estrategias"],
  ["Crece constantemente", "Cada mes aprende algo nuevo que aplica y cobra más"],
  ["Es reconocida como ESPECIALISTA", "Clientas la buscan específicamente a ella"],
  ["Trabaja igual, gana 3-4x más", "Mismas horas, mucho más dinero"],
  ["Atrae clientas premium naturalmente", "Su marketing filtra y atrae las clientas correctas"],
  ["Tiene sistema completo", "Paso a paso claro, materiales de consulta, comunidad"],
];

const incluido = [
  [
    "Balayage Avanzado",
    "4 técnicas impecables paso a paso (Glow Contrast, Shadow Balayage, Soft Brunette, Blond Contour)",
  ],
  ["Balayage Free Hands", "Cómo crear tu propia técnica de Balayage solo con tus manos"],
  ["Corrección de Color Profesional", "3 casos reales resueltos con fórmulas exactas"],
  ["Master Formulas", "Domina las fórmulas sin miedo con cantidades precisas"],
  ["Perfect Cut · Corte 360 Femenino", "2 cortes avanzados con técnicas de texturización"],
  ["Maestra de la Colorimetría", "Teoría del color aplicada y neutralización avanzada"],
  [
    "Marketing y Crecimiento para Estilistas",
    "Atrae clientas premium, posicionamiento especialista, Instagram estratégico",
  ],
  [
    "Los 7 Materiales del Estilista Exitoso",
    "Consulta desde tu teléfono en 1 minuto y elimina errores de corrección de color",
  ],
  [
    "Comunidad Exclusiva",
    "+10.000 alumnas activas en 12+ países compartiendo resultados e insights",
  ],
  ["Certificados Firmados por Gabriel Samra", "Muestra a tus clientas tu especialización oficial"],
];

const ofertaItems = [
  "Acceso completo por 1 año (365 días)",
  "8 cursos técnicos completos",
  "7 materiales exclusivos descargables",
  "Nuevos contenidos",
  "Comunidad exclusiva de +20.000 alumnas",
  "Certificados profesionales",
  "Soporte directo del equipo",
  "Actualizaciones gratuitas durante tu año",
];

const credenciales = [
  "2x Ganador OneShot Hair Award (el \u201cOscar del Balayage\u201d)",
  "Único latino en ganar este premio DOS VECES",
  "+15 años de experiencia en técnicas avanzadas",
  "+10.000 estilistas capacitadas en 12+ países",
  "Cobra $500+ por balayage en su salón de Miami",
  "Lista de espera de 3 meses",
  "200+ balayages ya agendados para 2026",
];

const faqs: [string, string][] = [
  [
    "¿En serio puedo cobrar $200+ por balayage después de la Academia?",
    "Sí. +10.000 alumnas ya lo hacen en 12+ países. El sistema funciona porque combina técnica impecable + posicionamiento + marketing. No es solo \u201caprender a hacer balayage\u201d. Es aprender a VENDER balayage premium.",
  ],
  [
    "¿Funciona en mi ciudad pequeña?",
    "Absolutamente. Alumnas en ciudades de 20.000 habitantes cobran $200+ aplicando el sistema. No depende del tamaño de la ciudad. Depende de CÓMO te posicionas y CÓMO atraes las clientas correctas.",
  ],
  [
    "¿Cuánto tiempo necesito estudiar por día?",
    "15-30 minutos diarios es suficiente. La Academia está diseñada para estilistas ocupadas. Clases cortas, directas, prácticas. Estudias a tu ritmo.",
  ],
  [
    "¿Es solo teoría o incluye práctica?",
    "TODO es práctico. Gabriel ejecuta cada técnica en clientas reales, paso a paso, con fórmulas exactas, tiempos precisos y cantidades en gramos y mililitros. Nada de \u201cun poco de esto\u201d. Todo medido.",
  ],
  [
    "¿Puedo acceder desde mi teléfono?",
    "¡Exactamente para eso fue diseñado! Plataforma 100% responsive. Estudias en tu casa y consultas materiales en tu teléfono durante el trabajo.",
  ],
  [
    "¿Las fórmulas funcionan con mi marca de productos?",
    "Sí. Gabriel explica cómo adaptar las bases numéricas y reflejos a cualquier marca. Los principios técnicos son universales.",
  ],
  [
    "¿Cuándo recibo mi acceso?",
    "Inmediatamente después del pago. Acceso completo llega a tu email en menos de 2 minutos. Puedes empezar hoy mismo.",
  ],
  [
    "¿Qué pasa si ya hice otros cursos antes?",
    "Perfecto. La Academia Samra es el sistema COMPLETO. Otros cursos enseñan técnica aislada. Aquí aprendes técnica + posicionamiento + marketing + materiales de consulta. Es lo que faltaba.",
  ],
  [
    "¿Puedo hacer preguntas si tengo dudas?",
    "Sí. Tienes acceso a la comunidad exclusiva de +10.000 alumnas y al soporte directo del equipo. Nunca estás sola.",
  ],
  [
    "¿Por qué tan barato ({{price}} vs {{full}})?",
    "Porque queremos que TODAS las estilistas tengan acceso. Esta oferta de lanzamiento es por tiempo limitado. Después vuelve a {{full}}/año o solo estará disponible con otros cursos premium.",
  ],
  [
    "¿Cuánto tiempo tengo para decidir?",
    "Esta oferta de {{price}} con {{discount}} de descuento puede terminar en cualquier momento. Es por lanzamiento limitado. No sabemos cuándo cerrará.",
  ],

];

function Check() {
  return <span className="mt-0.5 shrink-0 font-condensed text-sm font-bold text-success">✓</span>;
}

function Landing() {
  const pricing = usePricing();
  const priceLabel = pricing.format(pricing.price);
  const fullLabel = pricing.format(pricing.full);
  const discountLabel = pricing.format(pricing.discount);
  const perDayLabel = pricing.formatDecimal(pricing.price / 365);
  const withPrices = (text: string) =>
    text
      .replaceAll("{{price}}", priceLabel)
      .replaceAll("{{full}}", fullLabel)
      .replaceAll("{{discount}}", discountLabel);



  return (

    <main className="min-h-screen bg-background font-sans text-foreground antialiased">
      <CountdownBar discount={discountLabel} />

      {/* HERO */}
      <header className="relative overflow-hidden px-5 pb-16 pt-8 sm:px-8 lg:pb-24 lg:pt-14">
        <div aria-hidden className="pointer-events-none absolute inset-0 texture-grid" />
        <div aria-hidden className="pointer-events-none absolute inset-0 texture-dots opacity-70" />
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-0 h-[520px] w-[900px] -translate-x-1/2 rounded-full opacity-30 blur-[120px]"
          style={{ background: "var(--gradient-gold)" }}
        />

        <div className="relative mx-auto flex w-full max-w-4xl flex-col items-center text-center">
          <img
            src={logo}
            alt="Academia Samra 2.0"
            width={520}
            height={260}
            className="w-52 max-w-full sm:w-72"
          />
          <h1 className="mt-8 font-display text-[1.7rem] font-bold uppercase leading-[1.12] tracking-[0.01em] sm:text-4xl lg:text-[3.1rem]">
            Elimina cualquier tipo de <span className="text-gold-gradient">inseguridad técnica</span>{" "}
            antes de tocar el cabello de tu próxima clienta
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg lg:max-w-4xl">
            Domina técnicas avanzadas aprendiendo mientras Gabriel Samra ejecuta cada paso durante
            clases prácticas para realizar transformaciones impecables para cualquier cabello.
          </p>
          <p className="mt-7 font-condensed text-sm font-bold uppercase tracking-[0.3em] text-gold sm:text-base">
            Solo hoy con {discountLabel} de descuento
          </p>
          <CtaButton className="mt-7 w-full" sub="Acceso inmediato · Garantía de 7 días">
            Quiero entrar a la Academia
          </CtaButton>

          <div className="mt-14 grid w-full grid-cols-1 gap-px overflow-hidden rounded-sm border border-border bg-border sm:grid-cols-3">
            {[
              ["+50", "Clases prácticas ya grabadas"],
              ["+20.000", "Estilistas que eligen aprender con Gabriel Samra"],
              ["+8 cursos", "Ya grabados (pronto muchos más)"],
            ].map(([n, l]) => (
              <div key={l} className="bg-card px-6 py-7">
                <p className="font-display text-2xl font-bold text-gold-gradient sm:text-3xl">{n}</p>
                <p className="mt-2 font-condensed text-xs uppercase leading-snug tracking-[0.16em] text-muted-foreground">
                  {l}
                </p>
              </div>
            ))}
          </div>
        </div>
      </header>


      {/* DOBRA 2 */}
      <Section>
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow>El verdadero problema</Eyebrow>
          <SectionTitle className="mt-5">
            La inseguridad no te paraliza. Hace{" "}
            <span className="text-gold-gradient">imposible</span> tu crecimiento como estilista
          </SectionTitle>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {[
            "¿Cómo crecer si sientes miedo al ejecutar cada técnica?",
            "¿Cómo crecer si no transmites confianza frente a la clienta?",
            "¿Cómo ser una estilista premium si algunos resultados salen bien y otros no?",
          ].map((q) => (
            <div
              key={q}
              className="rounded-sm border border-border bg-card p-7 text-left transition-colors hover:border-gold/50"
            >
              <span className="font-display text-xl text-gold">⁉️</span>
              <p className="mt-4 text-base leading-relaxed text-foreground/90">{q}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* DOBRA 3 */}
      <Section className="bg-card/40">
        <div className="grid items-start gap-12 lg:grid-cols-2">
          <div>
            <Eyebrow>La causa real</Eyebrow>
            <SectionTitle className="mt-5">
              No es falta de experiencia. Es falta de{" "}
              <span className="text-gold-gradient">entrenamiento</span> y de dirección
            </SectionTitle>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground">
              La inseguridad toma control porque no tienes nada que pueda recordarte, que pueda
              mostrarte en la práctica cómo dar el paso correcto en segundos.
            </p>
          </div>
          <div className="space-y-4">
            {[
              "¿Cómo hacer un seccionado de Balayage?",
              "¿Cómo hacer la transición de corrección de color sin dejar manchas o líneas marcadas?",
              "¿Cómo aplicar la fórmula sin dejar líneas marcadas?",
            ].map((q) => (
              <p
                key={q}
                className="border-l-2 border-gold/60 bg-background/60 px-5 py-4 text-base leading-relaxed"
              >
                {q}
              </p>
            ))}
            <div className="pt-4">
              <p className="text-base leading-relaxed text-muted-foreground">
                No hay forma de enseñarte eso solo hablando. Necesitas verlo de cerca, recibir una
                explicación, observar la ejecución detalladamente.
              </p>
              <p className="mt-4 font-condensed text-lg font-semibold uppercase tracking-[0.08em] text-gold-light">
                Pudiendo volver cuantas veces quieras, en la etapa correcta, en el momento
                específico.
              </p>
            </div>
          </div>
        </div>
      </Section>


      {/* DOBRA 4 */}
      <Section>
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow>La práctica continua</Eyebrow>
          <SectionTitle className="mt-5">
            La práctica continua lleva a la perfección y a la eliminación completa de la{" "}
            <span className="text-gold-gradient">inseguridad</span>
          </SectionTitle>
        </div>
        <div className="mt-14 grid items-center gap-12 lg:grid-cols-2">
          <div className="space-y-5 text-base leading-relaxed text-muted-foreground">
            <p>
              El lunes, que era tu día libre, estás estudiando. Viendo una vez más el video de
              Balayage, ejecutando cada paso que Gabriel está haciendo.
            </p>
            <p>
              Poco a poco vas entendiendo por qué el seccionado debe dividirse de esa manera, por
              qué el cardado en esta técnica debe tener una tensión más suave.{" "}
              <span className="text-foreground">Las cosas empiezan a tener sentido.</span>
            </p>
            <p>
              El martes aparece una clienta queriendo Balayage. Muestras el resultado del lunes,
              compruebas que entregas un resultado impecable y cobras{" "}
              <span className="font-semibold text-gold-light">$200</span>. Ella acepta.
            </p>
            <p>
              No sientes inseguridad. Al contrario, te sientes confiada porque estás haciendo el
              mismo proceso que Gabriel hizo, cada etapa.
            </p>
            <p>
              Terminas el Balayage. La clienta queda encantada, se emociona y dice que nunca imaginó
              que quedaría tan hermosa.
            </p>
          </div>
          <figure className="overflow-hidden rounded-sm border border-border">
            <img
              src={estilista}
              alt="Estilista mostrando emocionada el resultado final de un balayage"
              loading="eager"
              width={1280}
              height={912}
              className="h-full w-full object-cover"
            />
          </figure>
        </div>
        <p className="mx-auto mt-12 max-w-3xl text-center font-display text-xl font-bold uppercase leading-snug tracking-[0.02em] sm:text-2xl">
          Ahí te das cuenta de que ya no sientes inseguridad y que{" "}
          <span className="text-gold-gradient">cambiaste una vida</span> y fuiste muy bien
          remunerada por eso.
        </p>
      </Section>

      {/* DOBRA 5 */}
      <Section className="bg-card/40">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <figure className="order-2 overflow-hidden rounded-sm border border-border lg:order-1">
            <img
              src={gabrielAlunas}
              alt="Gabriel Samra rodeado y abrazado por sus alumnas estilistas"
              loading="eager"
              width={1280}
              height={912}
              className="h-full w-full object-cover"
            />
          </figure>
          <div className="order-1 lg:order-2">
            <Eyebrow>Mi misión</Eyebrow>
            <SectionTitle className="mt-5">
              Esa es mi misión: <span className="text-gold-gradient">#YoCambioVIDAS</span>
            </SectionTitle>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground">
              <p>Cambiar tu vida a través de mi conocimiento técnico.</p>
              <p>
                Compartiendo todo lo que tuve que aprender para convertirme en{" "}
                <span className="text-foreground">El Rey del Balayage</span>.
              </p>
              <p>
                Es posible cambiar de vida como estilista, yo soy la prueba viva y quiero entregarte
                todo para que alcances el mismo resultado.
              </p>
              <p className="font-condensed text-lg uppercase tracking-[0.06em] text-gold-light">
                Por eso creé la mayor Netflix para dueñas de salón, la mayor plataforma de
                entrenamientos prácticos para estilistas.
              </p>
            </div>
          </div>
        </div>
      </Section>


      {/* DOBRA 6 */}
      <Section>
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow>La Academia Samra está dividida en 2 grandes temas</Eyebrow>
          <SectionTitle className="mt-5">
            <span className="text-gold-gradient">Dominio de Balayage</span>
          </SectionTitle>
          <p className="mt-5 text-base text-muted-foreground">
            Las 4 técnicas creadas y ejecutadas por Gabriel Samra todos los días.
          </p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {balayage.map((v) => (
            <StaticSquare key={v.src} {...v} />
          ))}
          {balayageAntesDespues.map((v) => (
            <StaticSquare key={v.src} {...v} />
          ))}
        </div>

      </Section>

      {/* DOBRA 7 */}
      <Section className="bg-card/40">
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow>Tema 2</Eyebrow>
          <SectionTitle className="mt-5">
            Dominio de otras <span className="text-gold-gradient">técnicas avanzadas</span>
          </SectionTitle>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {avanzadas.map((v) => (
            <StaticSquare key={v.src} {...v} caption="Antes y después" />
          ))}
        </div>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {["Cortes Avanzados", "Fórmulas Avanzadas"].map((t) => (
            <span
              key={t}
              className="rounded-sm border border-gold/40 px-5 py-2 font-condensed text-sm font-semibold uppercase tracking-[0.2em] text-gold-light"
            >
              {t}
            </span>
          ))}
        </div>
      </Section>


      {/* DOBRA 8 */}
      <Section>
        <div className="mx-auto max-w-3xl text-center">
          <SectionTitle>
            Domina las técnicas avanzadas{" "}
            <span className="text-gold-gradient">más valiosas</span> como estilista
          </SectionTitle>
          <p className="mt-5 text-base text-muted-foreground">
            Mira los cursos que están incluidos dentro de la Academia Samra.
          </p>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cursos.map((c) => (
            <div
              key={c.name}
              className="flex min-h-[10rem] items-center justify-center rounded-sm border border-border bg-card px-6 py-8 transition-colors hover:border-gold/50"
            >
              {c.logo ? (
                <img
                  src={c.logo}
                  alt={c.name}
                  loading="eager"
                  className="max-h-24 w-full object-contain"
                />
              ) : (
                <p className="text-center font-display text-lg font-bold uppercase leading-tight tracking-[0.06em] text-gold-gradient">
                  {c.name}
                </p>
              )}
            </div>
          ))}
        </div>

        <p className="mt-8 text-center font-condensed text-sm uppercase tracking-[0.24em] text-muted-foreground">
          Más otros cursos que se añadirán pronto
        </p>
      </Section>

      {/* DOBRA 9 */}
      <Section className="bg-card/40">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <Eyebrow>Aplicación propia</Eyebrow>
            <SectionTitle className="mt-5">
              La Academia Samra tiene su propia{" "}
              <span className="text-gold-gradient">aplicación</span>
            </SectionTitle>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground">
              Descarga la app en tu celular, inicia sesión y ten todas las clases, cursos y
              materiales disponibles para acceder donde estés.
            </p>
            <p className="mt-4 font-condensed text-lg uppercase tracking-[0.06em] text-gold-light">
              En cualquier momento, en cualquier lugar podrás evolucionar como estilista.
            </p>
          </div>
          <figure className="mx-auto flex w-full justify-center">
            <img
              src={appMockup}
              alt="Plataforma de la Academia Samra abierta en un notebook"
              loading="eager"
              width={1684}
              height={1512}
              className="h-auto w-full"
            />
          </figure>
        </div>
      </Section>


      {/* DOBRA 10 */}
      <Section>
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow>Resultados reales</Eyebrow>
          <SectionTitle className="mt-5">
            Muchas estilistas comunes se convirtieron en grandes{" "}
            <span className="text-gold-gradient">especialistas</span> gracias a la Academia Samra
          </SectionTitle>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {testimonios.map((v) => (
            <NativeVideo
              key={v.src}
              src={v.src}
              poster={v.poster}
              label="Alumna de la Academia"
            />
          ))}

        </div>
      </Section>

      {/* DOBRA 11 */}
      <Section className="bg-card/40">
        <div className="mx-auto max-w-3xl text-center">
          <SectionTitle>
            Quien está dentro de la Academia Samra{" "}
            <span className="text-gold-gradient">nunca para de evolucionar</span>
          </SectionTitle>
        </div>
        <ul className="mx-auto mt-12 grid max-w-4xl gap-4 sm:grid-cols-2">
          {evolucion.map((e, i) => (
            <li
              key={e}
              className={`flex items-start gap-3 rounded-sm border border-border bg-background/60 px-5 py-4 ${
                i === evolucion.length - 1 ? "sm:col-span-2" : ""
              }`}
            >
              <Check />
              <span className="text-base leading-snug">{e}</span>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-center font-display text-xl font-bold uppercase tracking-[0.02em] sm:text-2xl">
          No aprendes una vez y paras.{" "}
          <span className="text-gold-gradient">Evolucionas para siempre.</span>
        </p>
      </Section>


      {/* DOBRA 12 */}
      <Section>
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow>Antes y después</Eyebrow>
          <SectionTitle className="mt-5">
            La transformación que la Academia Samra causa en la vida de una{" "}
            <span className="text-gold-gradient">estilista</span>
          </SectionTitle>
        </div>
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <div className="rounded-sm border border-border bg-card/60 p-6 sm:p-8">
            <h3 className="font-condensed text-lg font-bold uppercase tracking-[0.2em] text-muted-foreground">
              Antes de la Academia Samra
            </h3>
            <ul className="mt-6 space-y-5">
              {antes.map(([t, s]) => (
                <li key={t} className="flex gap-3">
                  <span className="mt-0.5 shrink-0 text-sm text-destructive">✕</span>
                  <div>
                    <p className="font-semibold leading-snug text-foreground/90">{pricing.localizeUsdText(t)}</p>
                    <p className="mt-1 text-sm leading-snug text-muted-foreground">{pricing.localizeUsdText(s)}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div
            className="rounded-sm border border-gold/40 bg-card p-6 sm:p-8"
            style={{ boxShadow: "var(--glow-gold)" }}
          >
            <h3 className="font-condensed text-lg font-bold uppercase tracking-[0.2em] text-gold-gradient">
              Después de la Academia Samra
            </h3>
            <ul className="mt-6 space-y-5">
              {despues.map(([t, s]) => (
                <li key={t} className="flex gap-3">
                  <Check />
                  <div>
                    <p className="font-semibold leading-snug">{pricing.localizeUsdText(t)}</p>
                    <p className="mt-1 text-sm leading-snug text-muted-foreground">{pricing.localizeUsdText(s)}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* DOBRA 13 */}
      <Section className="bg-card/40">
        <div className="mx-auto max-w-3xl text-center">
          <SectionTitle>
            Lo que está incluido en la Academia Samra por menos de{" "}
            <span className="text-gold-gradient">{perDayLabel} por día</span>
          </SectionTitle>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {incluido.map(([t, s]) => (
            <div key={t} className="flex gap-4 rounded-sm border border-border bg-background/60 p-6">
              <Check />
              <div>
                <p className="font-condensed text-base font-bold uppercase tracking-[0.08em] text-gold-light">
                  {pricing.localizeUsdText(t)}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{pricing.localizeUsdText(s)}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-8 rounded-sm border border-gold/40 bg-card px-6 py-7 text-center">
          <p className="font-condensed text-base font-bold uppercase tracking-[0.2em] text-gold">
            🔄 Nuevos contenidos
          </p>
          <p className="mt-3 text-base text-muted-foreground">
            La Academia nunca para de crecer: pagas una vez, evolucionas para siempre durante tu año
            de acceso.
          </p>
        </div>
      </Section>


      {/* DOBRA 14 — OFERTA */}
      <Section id="oferta-checkout">
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow>Precio especial de lanzamiento</Eyebrow>
          <SectionTitle className="mt-5">
            Todo el sistema por{" "}
            <span className="text-gold-gradient">menos de {perDayLabel} por día</span>

          </SectionTitle>
        </div>
        <div
          className="mx-auto mt-12 max-w-3xl rounded-sm border border-gold/50 bg-card p-7 sm:p-10"
          style={{ boxShadow: "var(--glow-gold)" }}
        >
          <ul className="grid gap-3 sm:grid-cols-2">
            {ofertaItems.map((i) => (
              <li key={i} className="flex items-start gap-3">
                <Check />
                <span className="text-sm leading-snug sm:text-base">{i}</span>
              </li>
            ))}
          </ul>
          <div className="mt-9 border-t border-border pt-8 text-center">
            <p className="font-condensed text-sm uppercase tracking-[0.22em] text-muted-foreground">
              Todo esto normalmente cuesta
            </p>
            <p className="mt-2 font-display text-2xl font-bold text-muted-foreground line-through">
              {fullLabel}/año
            </p>
            <p className="mt-7 font-condensed text-sm uppercase tracking-[0.22em] text-gold">
              Hoy, por tiempo limitado
            </p>
            <div className="relative mt-3 flex flex-col items-center">
              <div
                aria-hidden
                className="pointer-events-none absolute left-1/2 top-1/2 h-40 w-[420px] max-w-full -translate-x-1/2 -translate-y-1/2 rounded-full opacity-25 blur-[70px]"
                style={{ background: "var(--gradient-gold)" }}
              />
              <p className="relative font-display text-[4.5rem] font-bold leading-[0.95] text-gold-gradient sm:text-[6.5rem]">
                {priceLabel}
              </p>
              <p className="relative mt-2 font-condensed text-lg font-bold uppercase tracking-[0.3em] text-foreground sm:text-xl">
                {pricing.suffix}
              </p>
              <div className="relative mt-4 h-px w-40 hairline-gold" />
            </div>

            <p className="mt-6 text-base text-muted-foreground">
              {priceLabel} ÷ 365 días ={" "}
              <span className="text-foreground">menos de {perDayLabel} por día</span>
            </p>
          </div>
          <CtaButton className="mt-9" sub="Pago único · Acceso inmediato" href="https://link.thesamraacademy.com/academia-samra-pg">
            Quiero entrar a la Academia ahora
          </CtaButton>
        </div>
      </Section>

      {/* DOBRA 15 — GARANTÍA */}
      <Section className="bg-card/40">
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow>Cero riesgo</Eyebrow>
          <div className="mt-7 flex justify-center">
            <svg
              viewBox="0 0 120 120"
              width="132"
              height="132"
              role="img"
              aria-label="Sello de garantía de 7 días"
              className="drop-shadow-[0_0_24px_oklch(0.82_0.11_85/25%)]"
            >
              <defs>
                <linearGradient id="sealGold" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="oklch(0.92 0.07 92)" />
                  <stop offset="45%" stopColor="oklch(0.78 0.13 84)" />
                  <stop offset="100%" stopColor="oklch(0.62 0.11 70)" />
                </linearGradient>
              </defs>
              <g fill="none" stroke="url(#sealGold)">
                <circle cx="60" cy="60" r="55" strokeWidth="1" opacity="0.55" />
                <circle cx="60" cy="60" r="48" strokeWidth="2" />
                <circle cx="60" cy="60" r="41" strokeWidth="0.8" opacity="0.7" />
              </g>
              {Array.from({ length: 36 }).map((_, i) => (
                <rect
                  key={i}
                  x="59.5"
                  y="4"
                  width="1"
                  height="6"
                  fill="url(#sealGold)"
                  opacity="0.6"
                  transform={`rotate(${i * 10} 60 60)`}
                />
              ))}
              <text
                x="60"
                y="52"
                textAnchor="middle"
                fill="url(#sealGold)"
                style={{ font: "700 30px var(--font-display), serif", letterSpacing: "1px" }}
              >
                7
              </text>
              <text
                x="60"
                y="68"
                textAnchor="middle"
                fill="url(#sealGold)"
                style={{ font: "700 12px var(--font-condensed), sans-serif", letterSpacing: "3px" }}
              >
                DÍAS
              </text>
              <text
                x="60"
                y="84"
                textAnchor="middle"
                fill="url(#sealGold)"
                opacity="0.9"
                style={{ font: "600 8px var(--font-condensed), sans-serif", letterSpacing: "2.2px" }}
              >
                GARANTÍA
              </text>
            </svg>
          </div>
          <SectionTitle className="mt-5">
            Garantía total de <span className="text-gold-gradient">7 días</span>
          </SectionTitle>
          <div className="mt-9 grid gap-3 text-left sm:grid-cols-2">
            {[
              "Entra a la Academia Samra",
              "Accede a todos los cursos",
              "Descarga los 7 materiales",
              "Aplica en tus próximas clientas",
            ].map((s) => (
              <div
                key={s}
                className="flex items-center gap-3 rounded-sm border border-border bg-background/60 px-5 py-4"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-gold/60 bg-gold/10">
                  <svg viewBox="0 0 24 24" width="13" height="13" aria-hidden>
                    <path
                      d="M4 12.5l5 5L20 6.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="text-gold"
                    />
                  </svg>
                </span>
                <p className="font-condensed text-base uppercase tracking-[0.08em]">{s}</p>
              </div>
            ))}
          </div>

          <p className="mt-8 text-base leading-relaxed text-muted-foreground">
            Si consultar los materiales y seguir los entrenamientos no te ayuda a ejecutar técnicas
            con más confianza y cobrar más, te devolvemos el 100% de tu dinero. Sin preguntas. Sin
            complicaciones.
          </p>
          <p className="mt-4 font-display text-xl font-bold uppercase tracking-[0.02em] text-gold-gradient">
            Cero riesgo. Todo el beneficio es tuyo.
          </p>
          <CtaButton className="mt-9" href="https://link.thesamraacademy.com/academia-samra-pg">Quiero garantizar mi acceso</CtaButton>
        </div>
      </Section>


      {/* DOBRA 16 — GABRIEL */}
      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <figure className="overflow-hidden rounded-sm border border-border">
            <img
              src={gabrielSalon}
              alt="Gabriel Samra en su salón consultando materiales de colorimetría"
              loading="eager"
              width={1104}
              height={1312}
              className="h-full w-full object-cover"
            />
          </figure>
          <div>
            <Eyebrow>Quién es</Eyebrow>
            <SectionTitle className="mt-5">
              <span className="text-gold-gradient">Gabriel Samra</span>
            </SectionTitle>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground">
              Reconocido internacionalmente como “El Rey del Balayage” y especialista en corrección
              de color.
            </p>
            <ul className="mt-7 space-y-3">
              {credenciales.map((c) => (
                <li key={c} className="flex items-start gap-3">
                  <Check />
                  <span className="text-base leading-snug">{pricing.localizeUsdText(c)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <blockquote className="mx-auto mt-14 max-w-3xl border-l-2 border-gold/60 pl-6 sm:pl-8">
          <p className="font-display text-lg leading-relaxed italic text-foreground/90 sm:text-xl">
            “Creé la Academia Samra porque vi a miles de estilistas trabajando con miedo, cobrando
            poco y sin saber cómo crecer. Mi misión es simple: darte el sistema COMPLETO que me
             llevó 15 años construir. Técnica impecable + posicionamiento premium + marketing
             estratégico. Eso es lo que separa estilistas de {pricing.formatUsd(80)} de estilistas de {pricing.formatUsd(200)}+. Y todo está
            aquí dentro, por menos de {perDayLabel} por día.”
          </p>
          <footer className="mt-5 font-condensed text-sm uppercase tracking-[0.24em] text-gold">
            — Gabriel Samra
          </footer>
        </blockquote>
      </Section>

      {/* DOBRA 17 — FAQ */}
      <Section className="bg-card/40">
        <div className="mx-auto max-w-3xl text-center">
          <SectionTitle>
            Preguntas <span className="text-gold-gradient">frecuentes</span>
          </SectionTitle>
        </div>
        <Accordion type="single" collapsible className="mx-auto mt-12 max-w-3xl">
          {faqs.map(([q, a], i) => (
            <AccordionItem key={q} value={`faq-${i}`} className="border-border">
              <AccordionTrigger className="text-left font-condensed text-base font-semibold uppercase tracking-[0.06em] text-foreground hover:text-gold-light sm:text-lg">
                {pricing.localizeUsdText(withPrices(q))}
              </AccordionTrigger>
              <AccordionContent className="text-base leading-relaxed text-muted-foreground">
                 {pricing.localizeUsdText(withPrices(a))}
              </AccordionContent>

            </AccordionItem>
          ))}
        </Accordion>
      </Section>

      {/* CTA FINAL */}
      <section className="relative overflow-hidden px-5 pb-20 pt-[50px] text-center sm:px-8 lg:pb-28 lg:pt-[82px]">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px hairline-gold" />
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[820px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-25 blur-[130px]"
          style={{ background: "var(--gradient-gold)" }}
        />
        <div className="relative mx-auto max-w-3xl">
          <img
            src={logo}
            alt="Academia Samra 2.0"
            loading="eager"
            width={420}
            height={210}
            className="mx-auto w-44 max-w-full sm:w-56"
          />
          <h2 className="mt-8 font-display text-2xl font-bold uppercase leading-tight sm:text-4xl">
            Hoy solo{" "}
            <span className="text-gold-gradient">
               {priceLabel}/año
            </span>{" "}
            con {discountLabel} de descuento

          </h2>
          <p className="mt-5 text-base text-muted-foreground">
            Esta oferta de lanzamiento puede terminar en cualquier momento.
          </p>
          <CtaButton className="mt-9" sub="Garantía total de 7 días · Acceso en menos de 2 minutos" href="https://link.thesamraacademy.com/academia-samra-pg">
            Quiero entrar a la Academia ahora
          </CtaButton>
        </div>
      </section>

      <footer className="border-t border-border px-5 py-10 text-center sm:px-8">
        <p className="font-condensed text-xs uppercase tracking-[0.24em] text-muted-foreground">
          Academia Samra 2.0 · Todos los derechos reservados
        </p>
      </footer>
    </main>
  );
}
