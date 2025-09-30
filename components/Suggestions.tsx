"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import type { GeoResult } from "./utils";

async function fetchCities(q: string): Promise<GeoResult[]> {
  if (!q || q.length < 2) return [];
  const url = new URL("https://geocoding-api.open-meteo.com/v1/search");
  url.searchParams.set("name", q);
  url.searchParams.set("count", "5");
  url.searchParams.set("language", "es");

  const res = await fetch(url.toString());
  if (!res.ok) throw new Error("Error de geocoding");
  const data = await res.json();
  return (data.results || []).map((r: any) => ({
    id: r.id,
    name: r.name,
    country: r.country || "",
    latitude: r.latitude,
    longitude: r.longitude,
  }));
}

export default function Suggestions({ query }: { query: string }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [items, setItems] = useState<GeoResult[]>([]);

  useEffect(() => {
    let active = true;
    setError(null);
    if (!query || query.length < 2) {
      setItems([]);
      return;
    }
    setLoading(true);
    fetchCities(query)
      .then((res) => active && setItems(res))
      .catch((e) => active && setError(e.message))
      .finally(() => active && setLoading(false));
    return () => { active = false; };
  }, [query]);

  if (!query || query.length < 2) return null;
  if (loading) return <p className="text-sm text-gray-500">Cargando…</p>;
  if (error) return <p className="text-sm text-red-600">Error: {error}</p>;
  if (items.length === 0) return <p className="text-sm text-gray-500">Sin resultados</p>;

  return (
    <ul className="divide-y divide-gray-200 dark:divide-gray-800 rounded-xl border border-gray-200 dark:border-gray-800 overflow-hidden">
      {items.map((c) => (
        <li key={c.id} className="flex items-center justify-between p-3">
          <div>
            <p className="font-medium">{c.name}</p>
            <p className="text-xs text-gray-500">{c.country} · {c.latitude.toFixed(2)}, {c.longitude.toFixed(2)}</p>
          </div>
          <Link
            className="btn text-sm"
            href={`/?name=${encodeURIComponent(c.name)}&country=${encodeURIComponent(c.country)}&lat=${c.latitude}&lon=${c.longitude}`}
          >Ver clima</Link>
        </li>
      ))}
    </ul>
  );
}
