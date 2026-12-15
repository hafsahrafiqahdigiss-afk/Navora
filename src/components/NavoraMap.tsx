"use client";

import { useEffect, useRef, useState } from "react";
import type { Country } from "@/lib/countries";

export type FriendPin = {
  id: number;
  name: string;
  lat: number;
  lng: number;
  updated_at: string | null;
};

type Props = {
  countries: Country[];
  friends: FriendPin[];
  myPos: { lat: number; lng: number } | null;
  focus: { lat: number; lng: number; key: number } | null;
  layer: "std" | "topo";
  weather: Record<string, { temp: number | null }>;
  onSelectCountry: (key: string) => void;
};

export default function NavoraMap({ countries, friends, myPos, focus, layer, weather, onSelectCountry }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const mapRef = useRef<unknown>(null);
  const countryMarkers = useRef<Map<string, unknown>>(new Map());
  const friendLayer = useRef<unknown>(null);
  const myMarker = useRef<unknown>(null);
  const selectedRef = useRef<string>("");
  const [failed, setFailed] = useState(false);
  const leafletRef = useRef<typeof import("leaflet") | null>(null);
  const tileRef = useRef<unknown>(null);
  const layerRef = useRef(layer);
  const weatherRef = useRef(weather);
  weatherRef.current = weather;
  const countriesRef = useRef(countries);
  countriesRef.current = countries;

  const tempOf = (c: Country) => weatherRef.current[c.key]?.temp ?? c.temp;

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const mod = (await import("leaflet")) as unknown as {
          default?: typeof import("leaflet");
        } & typeof import("leaflet");
        const L = (mod.default ?? mod) as typeof import("leaflet");
        if (cancelled || !ref.current || mapRef.current) return;
        leafletRef.current = L;
        const map = L.map(ref.current, {
          center: [6, 108],
          zoom: 4,
          zoomControl: false,
          attributionControl: true,
          scrollWheelZoom: false,
        });
        mapRef.current = map;
        const tile = layerRef.current === "topo"
          ? L.tileLayer("https://tile.opentopomap.org/{z}/{x}/{y}.png", { maxZoom: 17, attribution: "&copy; OpenStreetMap contributors, SRTM | &copy; OpenTopoMap (CC-BY-SA)" })
          : L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: "&copy; OpenStreetMap contributors" });
        tile.addTo(map);
        tileRef.current = tile;

        const flagIcon = (flag: string, active: boolean) =>
          L.divIcon({
            className: "navora-pin",
            html: `<div class="pin${active ? " is-active" : ""}"><span>${flag}</span></div>`,
            iconSize: [36, 36],
            iconAnchor: [18, 34],
          });

        const renderFlags = () => {
          const sel = selectedRef.current;
          countryMarkers.current.forEach((m, key) => {
            const c = countries.find((x) => x.key === key);
            if (c) (m as import("leaflet").Marker).setIcon(flagIcon(c.flag, key === sel));
          });
        };

        countries.forEach((c) => {
          const m = L.marker([c.lat, c.lng], { icon: flagIcon(c.flag, false), keyboard: true })
            .addTo(map)
            .bindTooltip(`${c.flag} ${c.name} ${tempOf(c)}°C`, {
              direction: "top",
              offset: [0, -34],
              opacity: 1,
              className: "pin-tip",
            });
          m.on("click", () => {
            selectedRef.current = c.key;
            renderFlags();
            onSelectCountry(c.key);
          });
          countryMarkers.current.set(c.key, m);
        });

        friendLayer.current = L.layerGroup().addTo(map);
        setTimeout(() => map.invalidateSize(), 350);
      } catch {
        if (!cancelled) setFailed(true);
      }
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (layerRef.current === layer && tileRef.current) return;
    layerRef.current = layer;
    const L = leafletRef.current as unknown as typeof import("leaflet") | null;
    const map = mapRef.current as import("leaflet").Map | null;
    if (!L || !map) return;
    if (tileRef.current) (tileRef.current as import("leaflet").TileLayer).remove();
    const tile = layer === "topo"
      ? L.tileLayer("https://tile.opentopomap.org/{z}/{x}/{y}.png", { maxZoom: 17, attribution: "&copy; OpenStreetMap contributors, SRTM | &copy; OpenTopoMap (CC-BY-SA)" })
      : L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: "&copy; OpenStreetMap contributors" });
    tile.addTo(map);
    tileRef.current = tile;
  }, [layer]);

  useEffect(() => {
    const map = mapRef.current as import("leaflet").Map | null;
    if (!map) return;
    countryMarkers.current.forEach((m, key) => {
      const c = countriesRef.current.find((x) => x.key === key);
      if (c) (m as import("leaflet").Marker).setTooltipContent(`${c.flag} ${c.name} ${tempOf(c)}°C`);
    });
  }, [weather]);

  useEffect(() => {
    const L = leafletRef.current as unknown as
      | typeof import("leaflet")
      | null;
    const map = mapRef.current as import("leaflet").Map | null;
    const layer = friendLayer.current as import("leaflet").LayerGroup | null;
    if (!L || !map || !layer) return;
    layer.clearLayers();
    const initials = (name: string) =>
      name
        .split(/\s+/)
        .slice(0, 2)
        .map((w) => w[0]?.toUpperCase())
        .join("") || "?";
    friends.forEach((f) => {
      const icon = L.divIcon({
        className: "navora-friend-pin",
        html: `<div class="friend-pin"><span>${initials(f.name)}</span></div>`,
        iconSize: [34, 34],
        iconAnchor: [17, 17],
      });
      L.marker([f.lat, f.lng], { icon })
        .addTo(layer)
        .bindPopup(
          `<b>${f.name.replace(/[<>&"]/g, "")}</b><br><small>${f.updated_at ? `Terakhir ${f.updated_at.replace("T", " ").slice(0, 16)}` : ""}</small>`,
        );
    });
  }, [friends]);

  useEffect(() => {
    const L = leafletRef.current as unknown as typeof import("leaflet") | null;
    const map = mapRef.current as import("leaflet").Map | null;
    if (!L || !map) return;
    if (myMarker.current) {
      (myMarker.current as import("leaflet").Marker).remove();
      myMarker.current = null;
    }
    if (myPos) {
      const icon = L.divIcon({
        className: "navora-me-pin",
        html: `<div class="me-pin"><span></span></div>`,
        iconSize: [22, 22],
        iconAnchor: [11, 11],
      });
      myMarker.current = L.marker([myPos.lat, myPos.lng], { icon })
        .addTo(map)
        .bindPopup("Lokasi saya (GPS menyala)");
    }
  }, [myPos]);

  useEffect(() => {
    const map = mapRef.current as import("leaflet").Map | null;
    if (map && focus) map.flyTo([focus.lat, focus.lng], 6, { duration: 0.8 });
  }, [focus]);

  useEffect(() => {
    const map = mapRef.current as import("leaflet").Map | null;
    if (!map) return;
    const sel = selectedRef.current;
    const c = sel ? countries.find((x) => x.key === sel) : undefined;
    if (!c) return;
    const L = leafletRef.current as unknown as typeof import("leaflet") | null;
    if (!L) return;
    countryMarkers.current.forEach((m, key) => {
      const cc = countries.find((x) => x.key === key);
      if (cc) {
        (m as import("leaflet").Marker).setIcon(
          L.divIcon({
            className: "navora-pin",
            html: `<div class="pin${key === sel ? " is-active" : ""}"><span>${cc.flag}</span></div>`,
            iconSize: [36, 36],
            iconAnchor: [18, 34],
          }),
        );
      }
    });
  }, [countries]);

  useEffect(() => {
    const map = mapRef.current as import("leaflet").Map | null;
    const L = leafletRef.current as unknown as typeof import("leaflet") | null;
    return () => {
      if (map && L) { try { map.remove(); } catch { /* sudah dilepas */ } }
      mapRef.current = null;
      countryMarkers.current.clear();
      friendLayer.current = null;
      myMarker.current = null;
      tileRef.current = null;
    };
  }, []);

  if (failed) {
    return (
      <div className="grid h-full place-items-center px-6 text-center text-sm text-teal-deep">
        Peta tidak dapat dimuat. Periksa koneksi internet, lalu muat ulang halaman.
      </div>
    );
  }

  return (
    <div ref={ref} className="h-full w-full" role="application" aria-label="Peta ASEAN" />
  );
}
