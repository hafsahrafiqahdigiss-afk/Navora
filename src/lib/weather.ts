"use client";

import { useEffect, useState } from "react";
import { COUNTRIES } from "./countries";

export type Weather = { temp: number | null; code: number | null };

const CACHE_MS = 10 * 60 * 1000;
let cache: { at: number; data: Record<string, Weather> } | null = null;
let inflight: Promise<Record<string, Weather>> | null = null;

async function loadWeather(): Promise<Record<string, Weather>> {
  const lat = COUNTRIES.map((c) => c.wxLat).join(",");
  const lon = COUNTRIES.map((c) => c.wxLng).join(",");
  const url =
    "https://api.open-meteo.com/v1/forecast?latitude=" + lat + "&longitude=" + lon +
    "&current=temperature_2m,weather_code&timezone=auto";
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), 12000);
  try {
    const res = await fetch(url, { cache: "no-store", signal: ctrl.signal });
    if (!res.ok) throw new Error("HTTP " + res.status);
    const json = (await res.json()) as Array<{ current?: { temperature_2m?: number; weather_code?: number } }>;
    const list = Array.isArray(json) ? json : [json as never];
    const out: Record<string, Weather> = {};
    COUNTRIES.forEach((c, i) => {
      const cur = list[i]?.current;
      out[c.key] = {
        temp: typeof cur?.temperature_2m === "number" ? Math.round(cur.temperature_2m) : null,
        code: typeof cur?.weather_code === "number" ? cur.weather_code : null,
      };
    });
    cache = { at: Date.now(), data: out };
    return out;
  } finally {
    clearTimeout(t);
  }
}

export function useLiveWeather(): Record<string, Weather> {
  const [data, setData] = useState<Record<string, Weather>>(cache?.data ?? {});
  useEffect(() => {
    let alive = true;
    const run = async () => {
      if (cache && Date.now() - cache.at < CACHE_MS) { if (alive) setData(cache.data); return; }
      try {
        if (!inflight) inflight = loadWeather().finally(() => { inflight = null; });
        const out = await inflight;
        if (alive) setData(out);
      } catch {
        /* cuaca tetap pakai angka bawaan negara */
      }
    };
    run();
    const id = setInterval(run, CACHE_MS);
    return () => { alive = false; clearInterval(id); };
  }, []);
  return data;
}

export function weatherIcon(code: number | null): string {
  if (code == null) return "☀️";
  if (code === 0) return "☀️";
  if (code === 1 || code === 2) return "🌤️";
  if (code === 3) return "☁️";
  if (code === 45 || code === 48) return "🌫️";
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) return "🌧️";
  if (code >= 95) return "⛈️";
  return "🌤️";
}
