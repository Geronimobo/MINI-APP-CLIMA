"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { getFavorites, type City, removeFavorite } from "./utils";

export default function FavoritesList() {
  const [items, setItems] = useState<City[]>([]);

  function refresh() {
    setItems(getFavorites());
  }

  useEffect(() => {
    refresh();
    const onUpdate = () => refresh();
    window.addEventListener("favorites:update", onUpdate);
    return () => window.removeEventListener("favorites:update", onUpdate);
  }, []);

  if (items.length === 0) return <p className="text-sm text-gray-500">Aún no tienes favoritos.</p>;

  return (
    <ul className="grid gap-3">
      {items.map((c, i) => (
        <li key={`${c.latitude}-${c.longitude}-${i}`} className="flex items-center justify-between card">
          <div>
            <p className="font-medium">{c.name} <span className="text-gray-500">{c.country ? `· ${c.country}` : ""}</span></p>
            <p className="text-xs text-gray-500">{c.latitude.toFixed(2)}, {c.longitude.toFixed(2)}</p>
          </div>
          <div className="flex gap-2">
            <Link className="btn text-sm" href={`/?name=${encodeURIComponent(c.name)}&country=${encodeURIComponent(c.country)}&lat=${c.latitude}&lon=${c.longitude}`}>Ver clima</Link>
            <button className="btn text-sm" onClick={() => { removeFavorite(c); refresh(); }}>Eliminar</button>
          </div>
        </li>
      ))}
    </ul>
  );
}
