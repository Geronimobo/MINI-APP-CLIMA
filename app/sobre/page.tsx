export default function Sobre() {
  return (
    <article className="prose dark:prose-invert max-w-none">
      <h1>Sobre la app</h1>
      <p>Mini‑app de clima hecha con Next.js (App Router), TypeScript y Tailwind CSS.</p>
      <ul>
        <li>Búsqueda por ciudad con sugerencias (debounce ≥ 300 ms).</li>
        <li>Clima actual y pronóstico de 3 días.</li>
        <li>Favoritos en <code>localStorage</code>.</li>
      </ul>
      <p>Datos de <a href="https://open-meteo.com/" target="_blank" rel="noreferrer">Open‑Meteo</a>.</p>
    </article>
  );
}
