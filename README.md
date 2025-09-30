# Mini‑App Clima (Next.js 14 + TS + Tailwind)

App de práctica que consulta Open‑Meteo para clima actual y pronóstico de 3 días, con buscador y favoritos.

## Requisitos
- Node 18+

## Instalación
```bash
npm i
npm run dev
```

Abre http://localhost:3000

## Despliegue en Vercel
1. Crea un repo en GitHub y sube el código.
2. Entra a Vercel → New Project → Importa el repo → Framework: Next.js → Deploy.

## Funcionalidades
- Búsqueda por ciudad con debounce (≥300 ms) y hasta 5 sugerencias.
- Vista de clima con temperatura, humedad y estado (weather code).
- Tabla con evolución horaria de temperatura (hasta 72 h ≈ 3 días).
- Favoritos en `localStorage` y página `/favoritos`.

## Accesibilidad y estados
- Mensajes de Cargando / Error / Sin resultados.
- Inputs con `label` y `aria`.

## Créditos de datos
- https://open-meteo.com/
