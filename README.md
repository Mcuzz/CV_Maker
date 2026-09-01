# CV_Maker

Constructor de CV paso a paso (wizard) con vista previa en vivo, catálogo de plantillas
intercambiables, guardado automático en el navegador (localStorage) y exportación a
PDF / PNG / JPG. Estilo visual inspirado en el portafolio personal de Natalia Urias.

## Stack

- **Vite** — dev server y bundler, sin overhead innecesario.
- **React 18 + TypeScript** — UI y tipado del modelo de datos del CV.
- **Tailwind CSS** — estilos utilitarios, sin CSS muerto en producción.
- **Zustand** (+ `persist`) — estado global ligero, con guardado automático en `localStorage`.
- **html-to-image** — exportar la vista previa como PNG/JPG.
- **canvas-confetti** — animación de confeti al guardar el proyecto.
- Exportar a PDF se resuelve con `window.print()` + reglas `@media print`, sin librerías pesadas.

Todo corre 100% en el cliente: no hay backend, no hay build de servidor, nada que
sobrecargue el navegador.

## Cómo correrlo

```bash
npm install
npm run dev
```

Abre `http://localhost:5173`.

Para build de producción:

```bash
npm run build
npm run preview
```

## Estructura

```
src/
├── store/useCVStore.ts       # Estado global del CV + persistencia
├── types/cv.ts                # Modelo de datos (CVData) compartido por pasos y plantillas
├── components/
│   ├── layout/                # Sidebar de pasos + panel de vista previa
│   ├── steps/                 # Los 7 pasos del wizard
│   ├── templates/              # Catálogo de plantillas de CV (registry)
│   └── ui/                    # Botones, inputs, modal
└── utils/                     # Exportar (PDF/PNG/JPG) y confeti
```

## Agregar una plantilla nueva

1. Crea `src/components/templates/TemplateNombre.tsx`. Debe recibir `{ data: CVData }`
   como prop y solo encargarse de cómo se ve — nunca mutar el estado.
2. Regístrala en `src/components/templates/templateRegistry.ts`.

Listo — aparece automáticamente en el selector de plantillas del paso final.

## Notas de diseño

- Todo el CV vive en un único objeto `CVData` (ver `src/types/cv.ts`). Los pasos leen/escriben
  pedazos de este objeto; las plantillas son componentes puros que solo renderizan.
- El guardado es automático (vía `zustand/persist`) — no hay botón de "guardar" que persista
  datos; el botón "Guardar proyecto" del último paso solo confirma visualmente (confeti) que
  todo quedó listo, ya que el progreso nunca se pierde al recargar.
