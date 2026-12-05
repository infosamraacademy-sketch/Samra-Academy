import { useState, type ReactNode } from "react";

export function GoldRule({ className = "" }: { className?: string }) {
  return <div className={`h-px w-full hairline-gold ${className}`} />;
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="font-condensed text-xs font-semibold uppercase tracking-[0.4em] text-gold">
      {children}
    </p>
  );
}

export function SectionTitle({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <h2
      className={`font-display text-2xl leading-[1.15] font-bold uppercase tracking-[0.02em] text-foreground sm:text-3xl lg:text-[2.6rem] ${className}`}
    >
      {children}
    </h2>
  );
}

export function Section({
  children,
  id,
  className = "",
}: {
  children: ReactNode;
  id?: string;
  className?: string;
}) {
  return (
    <section id={id} className={`relative px-5 py-16 sm:px-8 lg:py-24 ${className}`}>
      {/* Línea dorada fina que separa todas las secciones */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px hairline-gold" />
      <div className="mx-auto w-full max-w-6xl">{children}</div>
    </section>
  );
}

export function CtaButton({
  children,
  className = "",
  sub,
  href = "#oferta-checkout",
}: {
  children: ReactNode;
  className?: string;
  sub?: string;
  href?: string;
}) {
  const isExternal = href.startsWith("http");
  return (
    <div className={`flex flex-col items-center gap-3 ${className}`}>
      <a
        href={href}
        {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className="group relative inline-flex w-full max-w-xl items-center justify-center overflow-hidden rounded-sm bg-gold-gradient px-8 py-5 text-center font-condensed text-base font-bold uppercase tracking-[0.16em] text-primary-foreground transition-transform duration-300 hover:scale-[1.02] sm:text-lg"
        style={{ boxShadow: "var(--shadow-gold)" }}
      >
        <span className="relative z-10">{children}</span>
        <span className="absolute inset-0 -translate-x-full bg-foreground/25 transition-transform duration-700 group-hover:translate-x-full" />
      </a>
      {sub ? (
        <p className="font-condensed text-xs uppercase tracking-[0.22em] text-muted-foreground">
          {sub}
        </p>
      ) : null}
    </div>
  );
}

export function DriveVideo({
  id,
  label,
  caption,
  square = false,
  crop = "vertical",
}: {
  id: string;
  label: string;
  caption?: string;
  square?: boolean;
  /** "vertical" = fuente 9:16 (recorta arriba/abajo) | "horizontal" = fuente 16:9 (recorta laterales) */
  crop?: "vertical" | "horizontal";
}) {
  // Facade: el iframe de Drive sólo se carga al hacer clic (mucho más rápido al abrir la página).
  const [active, setActive] = useState(false);
  const poster = `https://drive.google.com/thumbnail?id=${id}&sz=w640`;

  const frameStyle =
    crop === "horizontal"
      ? { width: "177.78%", height: "100%", top: 0, left: "-38.89%" }
      : { width: "100%", height: "177.78%", top: "-38.89%", left: 0 };

  const media = active ? (
    <iframe
      src={`https://drive.google.com/file/d/${id}/preview`}
      title={label}
      loading="lazy"
      allow="autoplay; encrypted-media"
      allowFullScreen
      className={square ? "absolute" : "absolute inset-0 h-full w-full"}
      style={square ? frameStyle : undefined}
    />
  ) : (
    <button
      type="button"
      onClick={() => setActive(true)}
      aria-label={`Reproducir ${label}`}
      className="absolute inset-0 h-full w-full cursor-pointer"
    >
      <img
        src={poster}
        alt=""
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover object-center"
        onError={(e) => {
          e.currentTarget.style.display = "none";
        }}
      />
      <span className="absolute inset-0 bg-background/35" />
      <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gold-gradient">
        <span className="ml-1 block h-0 w-0 border-y-[9px] border-l-[15px] border-y-transparent border-l-[color:var(--primary-foreground)]" />
      </span>
    </button>
  );

  return (
    <figure className="group overflow-hidden rounded-sm border border-border bg-card">
      <div
        className={`relative w-full overflow-hidden bg-background ${
          square ? "aspect-square" : "aspect-[9/16]"
        }`}
      >
        {media}
      </div>
      <figcaption className="border-t border-border px-4 py-4">
        <p className="font-display text-sm font-bold uppercase tracking-[0.12em] text-gold-light">
          {label}
        </p>
        {caption ? (
          <p className="mt-1 font-condensed text-xs uppercase tracking-[0.18em] text-muted-foreground">
            {caption}
          </p>
        ) : null}
      </figcaption>
    </figure>
  );
}

/** Antes y después desde Google Drive (cuadrado, sin botón de play). */
export function DriveImage({
  id,
  label,
  caption,
}: {
  id: string;
  label: string;
  caption?: string;
}) {
  return (
    <figure className="overflow-hidden rounded-sm border border-border bg-card">
      <div className="relative aspect-square w-full overflow-hidden bg-background">
        <img
          src={`https://drive.google.com/thumbnail?id=${id}&sz=w640`}
          alt={`${label} — antes y después`}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
      </div>
      <figcaption className="border-t border-border px-4 py-4">
        <p className="font-display text-sm font-bold uppercase tracking-[0.12em] text-gold-light">
          {label}
        </p>
        {caption ? (
          <p className="mt-1 font-condensed text-xs uppercase tracking-[0.18em] text-muted-foreground">
            {caption}
          </p>
        ) : null}
      </figcaption>
    </figure>
  );
}

/** Antes y después estático (cuadrado), mismo marco que los videos. */
export function StaticSquare({
  src,
  label,
  caption,
}: {
  src: string;
  label: string;
  caption?: string;
}) {
  return (
    <figure className="overflow-hidden rounded-sm border border-border bg-card">
      <div className="relative aspect-square w-full overflow-hidden bg-background">
        <img
          src={src}
          alt={`${label} — antes y después`}
          loading="eager"
          fetchPriority="high"
          decoding="sync"
          width={800}
          height={800}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
      </div>

      <figcaption className="border-t border-border px-4 py-4">
        <p className="font-display text-sm font-bold uppercase tracking-[0.12em] text-gold-light">
          {label}
        </p>
        {caption ? (
          <p className="mt-1 font-condensed text-xs uppercase tracking-[0.18em] text-muted-foreground">
            {caption}
          </p>
        ) : null}
      </figcaption>
    </figure>
  );
}

/** Video nativo (MP4 servido por el CDN del sitio) con facade de póster. */
export function NativeVideo({
  src,
  poster,
  label,
  hideLabel = false,
}: {
  src: string;
  poster: string;
  label: string;
  hideLabel?: boolean;
}) {
  const [active, setActive] = useState(false);


  return (
    <figure className="group overflow-hidden rounded-sm border border-border bg-card">
      <div className="relative aspect-[9/16] w-full overflow-hidden bg-background">
        {active ? (
          <video
            src={src}
            poster={poster}
            controls
            autoPlay
            playsInline
            preload="metadata"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        ) : (
          <button
            type="button"
            onClick={() => setActive(true)}
            aria-label={`Reproducir ${label}`}
            className="absolute inset-0 h-full w-full cursor-pointer"
          >
            <img
              src={poster}
              alt=""
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
            <span className="absolute inset-0 bg-background/35" />
            <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gold-gradient">
              <span className="ml-1 block h-0 w-0 border-y-[9px] border-l-[15px] border-y-transparent border-l-[color:var(--primary-foreground)]" />
            </span>
          </button>
        )}
      </div>
      {hideLabel ? null : (
        <figcaption className="border-t border-border px-4 py-4">
          <p className="font-display text-sm font-bold uppercase tracking-[0.12em] text-gold-light">
            {label}
          </p>
        </figcaption>
      )}

    </figure>
  );
}
