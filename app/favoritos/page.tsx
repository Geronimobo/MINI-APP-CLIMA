"use client";
import FavoritesList from "@/components/FavoritesList";

export default function Favoritos() {
  return (
    <div className="grid gap-6">
      <div className="card">
        <h1 className="text-xl font-semibold mb-2">Favoritos</h1>
        <p className="text-sm text-gray-500 mb-4">Tus ciudades guardadas en este navegador.</p>
        <FavoritesList />
      </div>
    </div>
  );
}
