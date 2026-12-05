import { useEffect, useState } from "react";

const TOTAL = 30 * 60;

function pad(n: number) {
  return n.toString().padStart(2, "0");
}

export function CountdownBar({ discount }: { discount: string }) {
  const [left, setLeft] = useState(TOTAL);

  useEffect(() => {
    const timer = setInterval(() => {
      setLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const minutes = Math.floor(left / 60);
  const seconds = left % 60;

  return (
    <div className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-1 px-4 py-2.5 text-center sm:flex-row sm:justify-center sm:gap-4">
        <p className="font-condensed text-[0.7rem] font-semibold uppercase leading-tight tracking-[0.18em] text-gold-light sm:text-xs">
          ⚡ Oferta relámpago desbloqueada — {discount} de descuento exclusiva para inscritos en el
          desafío
        </p>
        <span
          aria-live="off"
          className="rounded-sm bg-gold-gradient px-3 py-1 font-condensed text-sm font-bold tabular-nums tracking-[0.14em] text-primary-foreground"
        >
          {pad(minutes)}:{pad(seconds)}
        </span>
      </div>
    </div>
  );
}
