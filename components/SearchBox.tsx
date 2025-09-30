"use client";
import { useEffect, useState } from "react";
import Suggestions from "./Suggestions";

export default function SearchBox() {
  const [query, setQuery] = useState("");
  const [debounced, setDebounced] = useState("");

  useEffect(() => {
    const id = setTimeout(() => setDebounced(query.trim()), 300);
    return () => clearTimeout(id);
  }, [query]);

  return (
    <div>
      <label htmlFor="city" className="block text-sm font-medium mb-2">Buscar ciudad</label>
      <input
        id="city"
        className="input"
        placeholder="Ej: Bogotá, Madrid, Buenos Aires"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        aria-describedby="city-help"
        autoComplete="off"
      />
      <p id="city-help" className="mt-2 text-xs text-gray-500">Escribe al menos 2 letras. Se muestran hasta 5 resultados.</p>
      <div className="mt-3">
        <Suggestions query={debounced} />
      </div>
    </div>
  );
}
