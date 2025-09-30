"use client";
import { useEffect, useMemo, useState } from "react";
import { WEATHER_CODE, type City, type Forecast, saveFavorite, removeFavorite } from "./utils";

async function fetchForecast(lat: number, lon: number): Promise<Forecast> {
  const url = new URL("https://api.open-meteo.com/v1/forecast");
  url.searchParams.set("latitude", String(lat));
  url.searchParams.set("longitude", String(lon));
  url.searchParams.set("current_weather", "true");
  url.searchParams.set("hourly", "temperature_2m,relativehumidity_2m,weathercode");
  url.searchParams.set("forecast_days", "3");
  url.searchParams.set("timezone", "auto");

  const res = await fetch(url.toString());
  if (!res.ok) throw new Error("Error al obtener pronóstico");
  const data = await res.json();

  const current = {
    temperature: data.current_weather?.temperature ?? NaN,
    humidity: data.hourly?.relativehumidity_2m?.[0] ?? NaN,
    weathercode: data.current_weather?.weathercode ?? 0,
  };

  const hours: { time: string; temperature: number }[] = (data.hourly?.time || []).map((t: string, i: number) => ({
    time: t,
    temperature: data.hourly.temperature_2m[i],
  }));

  return { current, hours };
}

export default function WeatherPanel({ initialLocation }: { initialLocation: City | null }) {
  const [city, setCity] = useState<City | null>(initialLocation);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [forecast, setForecast] = useState<Forecast | null>(null);

  // Versión local de favoritos para forzar re-cálculo de "isFavorite"
  const [favVersion, setFavVersion] = useState(0);

  useEffect(() => {
    if (!city) return;
    setLoading(true);
    setError(null);
    setForecast(null);
    fetchForecast(city.latitude, city.longitude)
      .then(setForecast)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [city]);

  // Detectar ciudad desde URL inicial si no hay city (ej: entrar sin pasar por Suggestions)
  useEffect(() => {
    if (initialLocation) setCity(initialLocation);
  }, [initialLocation]);

  // Escuchar cambios globales de favoritos (por ej. desde /favoritos)
  useEffect(() => {
    const onFav = () => setFavVersion((v) => v + 1);
    if (typeof window !== "undefined") {
      window.addEventListener("favorites:update", onFav);
    }
    return () => {
      if (typeof window !== "undefined") {
        window.removeEventListener("favorites:update", onFav);
      }
    };
  }, []);

  const isFavorite = useMemo(() => {
    if (!city || typeof window === "undefined") return false;
    try {
      const list: City[] = JSON.parse(localStorage.getItem("favorites") || "[]");
      return list.some((c) => c.latitude === city.latitude && c.longitude === city.longitude);
    } catch {
      return false;
    }
  }, [city, favVersion]); // <- clave: también depende de favVersion

  function toggleFavorite() {
    if (!city) return;
    if (isFavorite) removeFavorite(city);
    else saveFavorite(city);

    // Notificar a otras vistas y forzar re-cálculo local
    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event("favorites:update"));
    }
    setFavVersion((v) => v + 1);
  }

  return (
    <section className="card">
      <h2 className="text-lg font-semibold mb-3">Clima</h2>
      {!city && <p className="text-sm text-gray-500">Selecciona una ciudad para ver el clima.</p>}
      {city && (
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xl font-semibold">
                {city.name} <span className="text-gray-500">{city.country ? `· ${city.country}` : ""}</span>
              </p>
              <p className="text-xs text-gray-500">
                {city.latitude.toFixed(2)}, {city.longitude.toFixed(2)}
              </p>
            </div>

            <button
              className={`btn text-sm transition-colors ${
                isFavorite
                  ? "bg-yellow-100 border-yellow-300 text-yellow-700 dark:bg-yellow-900/20 dark:border-yellow-700 dark:text-yellow-300"
                  : ""
              }`}
              onClick={toggleFavorite}
              aria-pressed={isFavorite}
              aria-label={isFavorite ? "Quitar de favoritos" : "Agregar a favoritos"}
              title={isFavorite ? "Quitar de favoritos" : "Agregar a favoritos"}
            >
              <span aria-hidden="true" className="text-lg">{isFavorite ? "★" : "☆"}</span>
              {isFavorite ? "Quitar" : "Favorito"}
            </button>
          </div>

          {loading && <p className="text-sm text-gray-500">Cargando…</p>}
          {error && <p className="text-sm text-red-600">Error: {error}</p>}

          {forecast && (
            <div className="grid gap-4">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="card">
                  <p className="text-xs text-gray-500">Temp. actual</p>
                  <p className="text-2xl font-semibold">{forecast.current.temperature}°C</p>
                </div>
                <div className="card">
                  <p className="text-xs text-gray-500">Humedad</p>
                  <p className="text-2xl font-semibold">
                    {Number.isFinite(forecast.current.humidity) ? `${forecast.current.humidity}%` : "—"}
                  </p>
                </div>
                <div className="card col-span-2 sm:col-span-2">
                  <p className="text-xs text-gray-500">Estado</p>
                  <p className="text-lg font-medium">
                    {WEATHER_CODE[forecast.current.weathercode] || `Código ${forecast.current.weathercode}`}
                  </p>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left text-gray-500">
                      <th className="py-2 pr-4">Hora</th>
                      <th className="py-2">Temperatura (°C)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {forecast.hours.slice(0, 72).map((h, i) => (
                      <tr key={i} className="border-t border-gray-200 dark:border-gray-800">
                        <td className="py-2 pr-4">{new Date(h.time).toLocaleString()}</td>
                        <td className="py-2">{h.temperature}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
