export type City = {
  name: string;
  country: string;
  latitude: number;
  longitude: number;
};

export type GeoResult = {
  id: number;
  name: string;
  country: string;
  latitude: number;
  longitude: number;
};

export type Forecast = {
  current: {
    temperature: number;
    humidity: number;
    weathercode: number;
  };
  hours: { time: string; temperature: number }[];
};

export const WEATHER_CODE: Record<number, string> = {
  0: "Despejado",
  1: "Principalmente despejado",
  2: "Parcialmente nublado",
  3: "Nublado",
  45: "Niebla",
  48: "Niebla con escarcha",
  51: "Llovizna ligera",
  53: "Llovizna moderada",
  55: "Llovizna intensa",
  61: "Lluvia ligera",
  63: "Lluvia moderada",
  65: "Lluvia intensa",
  71: "Nieve ligera",
  73: "Nieve moderada",
  75: "Nieve intensa",
  95: "Tormenta",
  96: "Tormenta con granizo ligero",
  99: "Tormenta con granizo fuerte",
};

export function saveFavorite(city: City) {
  if (typeof window === "undefined") return;
  const key = "favorites";
  const list: City[] = JSON.parse(localStorage.getItem(key) || "[]");
  const exists = list.some(
    (c) => c.latitude === city.latitude && c.longitude === city.longitude
  );
  if (!exists) {
    list.push(city);
    localStorage.setItem(key, JSON.stringify(list));
  }
}

export function removeFavorite(city: City) {
  if (typeof window === "undefined") return;
  const key = "favorites";
  let list: City[] = JSON.parse(localStorage.getItem(key) || "[]");
  list = list.filter(
    (c) => !(c.latitude === city.latitude && c.longitude === city.longitude)
  );
  localStorage.setItem(key, JSON.stringify(list));
}

export function getFavorites(): City[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem("favorites") || "[]");
  } catch {
    return [];
  }
}
