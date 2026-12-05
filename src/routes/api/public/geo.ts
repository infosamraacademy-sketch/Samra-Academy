import { createFileRoute } from "@tanstack/react-router";

/**
 * Devuelve el país del visitante a partir de la IP.
 * 1) headers del edge (Cloudflare / proxy)
 * 2) fallback: lookup público por IP (sin datos sensibles, sólo el ISO country)
 */
function clientIp(request: Request): string {
  const xff = request.headers.get("x-forwarded-for") || "";
  const first = xff.split(",")[0]?.trim();
  return (
    request.headers.get("cf-connecting-ip") ||
    request.headers.get("x-real-ip") ||
    first ||
    ""
  );
}

async function lookupCountry(ip: string): Promise<string> {
  if (!ip) return "";
  try {
    const res = await fetch(`https://ipwho.is/${encodeURIComponent(ip)}?fields=country_code`, {
      headers: { accept: "application/json" },
    });
    if (res.ok) {
      const data = (await res.json()) as { country_code?: string };
      if (data.country_code) return data.country_code;
    }
  } catch {
    /* ignore */
  }
  try {
    const res = await fetch(`https://ipapi.co/${encodeURIComponent(ip)}/country/`);
    if (res.ok) {
      const text = (await res.text()).trim();
      if (/^[A-Za-z]{2}$/.test(text)) return text;
    }
  } catch {
    /* ignore */
  }
  return "";
}

export const Route = createFileRoute("/api/public/geo")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        let country =
          request.headers.get("cf-ipcountry") ||
          request.headers.get("x-vercel-ip-country") ||
          request.headers.get("x-country-code") ||
          "";

        if (!country || country === "XX" || country === "T1") {
          country = await lookupCountry(clientIp(request));
        }

        return new Response(JSON.stringify({ country: country.toUpperCase() }), {
          headers: {
            "content-type": "application/json",
            "cache-control": "no-store",
          },
        });
      },
    },
  },
});
