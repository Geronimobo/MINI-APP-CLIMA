# Mini App Clima

Weather app built with Next.js 14, TypeScript and Tailwind, using the Open-Meteo API for current conditions and a three-day forecast.

Live at https://mini-app-clima.vercel.app

## Features

- City search with debounce and up to five suggestions
- Current temperature, humidity and conditions
- Hourly temperature table covering about 72 hours
- Favourites saved in localStorage, with their own page at /favoritos
- Loading, error and empty states, with labelled and accessible inputs

## Running it

```bash
npm install
npm run dev
```

Requires Node 18 or newer. Then open http://localhost:3000

## Data

Weather data from https://open-meteo.com
