import { useEffect, useState } from "react";

export type CurrencyCode = "USD" | "BRL" | "EUR" | "CLP" | "ARS" | "MXN" | "COP" | "PEN" | "PYG";

export type Pricing = {
  currency: CurrencyCode;
  /** Precio de la oferta (número) */
  price: number;
  /** Precio normal tachado */
  full: number;
  /** Descuento comunicado */
  discount: number;
  /** Sufijo mostrado bajo el precio grande */
  suffix: string;
  locale: string;
  /** Ej: "$397", "CLP 189.990" */
  format: (value: number) => string;
  /** Ej: "$1,10" */
  formatDecimal: (value: number) => string;
  /** Convierte y formatea una referencia expresada originalmente en USD. */
  formatUsd: (value: number) => string;
  /** Sustituye todas las referencias $X de un texto por la moneda del visitante. */
  localizeUsdText: (text: string | undefined) => string;
};

type PriceRow = {
  currency: CurrencyCode;
  price: number;
  full: number;
  discount: number;
  locale: string;
};

/**
 * Precio final por país (última columna de la tabla).
 * `discount` = equivalente de USD 500 en la moneda local;
 * `full` = price + discount (precio normal tachado).
 */
const DEFAULT_ROW: PriceRow = {
  currency: "USD",
  price: 397,
  full: 897,
  discount: 500,
  locale: "en-US",
};

const COUNTRY_PRICES: Record<string, PriceRow> = {
  // Estados Unidos y resto del mundo -> USD 397
  US: DEFAULT_ROW,
  // Brasil -> BRL 100 (descuento = BRL 500)
  BR: { currency: "BRL", price: 655, full: 1155, discount: 500, locale: "pt-BR" },
  // Chile -> CLP 189.990 (descuento = USD 500 -> CLP 479.990)
  CL: { currency: "CLP", price: 189990, full: 669990, discount: 479990, locale: "es-CL" },
  // Uruguay -> USD 197
  UY: { currency: "USD", price: 197, full: 697, discount: 500, locale: "en-US" },
  // Argentina -> ARS 219.990 (descuento = USD 500 -> ARS 739.000)
  AR: { currency: "ARS", price: 219990, full: 958990, discount: 739000, locale: "es-AR" },
  // México -> MXN 2.190 (descuento = USD 500 -> MXN 8.730)
  MX: { currency: "MXN", price: 2190, full: 10920, discount: 8730, locale: "es-MX" },
  // República Dominicana -> USD 127
  DO: { currency: "USD", price: 127, full: 627, discount: 500, locale: "en-US" },
  // Colombia -> COP 319.990 (descuento = USD 500 -> COP 1.613.000)
  CO: { currency: "COP", price: 319990, full: 1932990, discount: 1613000, locale: "es-CO" },
  // Perú -> PEN 329 (descuento = USD 500 -> PEN 1.695)
  PE: { currency: "PEN", price: 329, full: 2024, discount: 1695, locale: "es-PE" },
  // Ecuador -> USD 97
  EC: { currency: "USD", price: 97, full: 597, discount: 500, locale: "en-US" },
  // Paraguay -> PYG 609.960 (descuento = USD 500 -> PYG 3.700.000)
  PY: { currency: "PYG", price: 609960, full: 4309960, discount: 3700000, locale: "es-PY" },
};

/** España y zona euro -> EUR 247 (descuento = USD 500 -> EUR 437) */
const EUR_ROW: PriceRow = { currency: "EUR", price: 247, full: 684, discount: 437, locale: "es-ES" };

const EURO_COUNTRIES = new Set([
  "ES", "AT", "BE", "CY", "DE", "EE", "FI", "FR", "GR", "IE", "IT", "LT", "LU",
  "LV", "MT", "NL", "PT", "SI", "SK", "AD", "MC", "SM", "VA", "ME", "XK",
]);

export function rowForCountry(country: string): PriceRow {
  const c = (country || "").toUpperCase();
  if (COUNTRY_PRICES[c]) return COUNTRY_PRICES[c];
  if (EURO_COUNTRIES.has(c)) return EUR_ROW;
  return DEFAULT_ROW;
}

export function buildPricing(row: PriceRow): Pricing {
  const prefix: Record<CurrencyCode, string> = {
    USD: "$",
    BRL: "R$ ",
    EUR: "€",
    CLP: "CLP $",
    ARS: "ARS $",
    MXN: "MXN $",
    COP: "COP $",
    PEN: "S/ ",
    PYG: "Gs. ",
  };
  const number = (value: number, decimals: boolean) =>
    new Intl.NumberFormat(row.locale, {
      minimumFractionDigits: decimals ? 2 : 0,
      maximumFractionDigits: decimals ? 2 : 0,
    }).format(value);
  const format = (value: number, decimals = false) => `${prefix[row.currency]}${number(value, decimals)}`;
  const usdRate = row.discount / 500;
  const formatUsd = (value: number) => format(value * usdRate);
  const localizeUsdText = (text: string | undefined) =>
    (text ?? "").replace(/\$(\d+(?:[.,]\d+)?)(?:-(\d+(?:[.,]\d+)?))?/g, (_match, from: string, to?: string) => {
      const first = formatUsd(Number(from.replace(",", ".")));
      return to ? `${first}-${formatUsd(Number(to.replace(",", ".")))}` : first;
    });
  return {
    currency: row.currency,
    price: row.price,
    full: row.full,
    discount: row.discount,
    suffix: `${row.currency} / año`,
    locale: row.locale,
    format: (value) => format(value),
    formatDecimal: (value) => format(value, true),
    formatUsd,
    localizeUsdText,
  };
}

/** Detecta el país por IP (server) y devuelve los precios locales. */
async function detectCountry(): Promise<string> {
  try {
    const res = await fetch(`https://ipwho.is/?fields=country_code&_=${Date.now()}`, {
      cache: "no-store",
    });
    if (res.ok) {
      const data = (await res.json()) as { country_code?: string };
      if (data.country_code) return data.country_code;
    }
  } catch {
    /* ignore */
  }
  try {
    const res = await fetch(`https://ipapi.co/json/?_=${Date.now()}`, { cache: "no-store" });
    if (res.ok) {
      const data = (await res.json()) as { country_code?: string };
      if (data.country_code) return data.country_code;
    }
  } catch {
    /* ignore */
  }
  try {
    const res = await fetch(`/api/public/geo?_=${Date.now()}`, { cache: "no-store" });
    if (res.ok) {
      const data = (await res.json()) as { country?: string };
      if (data.country) return data.country;
    }
  } catch {
    /* ignore */
  }
  try {
    return new Intl.Locale(navigator.language).region ?? "";
  } catch {
    return "";
  }
}

export function usePricing(): Pricing {
  const [row, setRow] = useState<PriceRow>(DEFAULT_ROW);

  useEffect(() => {
    let cancelled = false;
    void detectCountry().then((country) => {
      if (!cancelled && country) setRow(rowForCountry(country));
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return buildPricing(row);
}
