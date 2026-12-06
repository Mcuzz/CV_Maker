import { ReactNode, useEffect, useRef, useState } from "react";
import { PAGE_WIDTH, PAGE_HEIGHT } from "./CVPage";

interface ScaledPageProps {
  children: ReactNode;
  /** Espacio (px) que se resta a la altura de la ventana para que la hoja no se salga de la pantalla */
  heightOffset?: number;
}

/**
 * Muestra una hoja completa (CVPage) escalada para que quepa en el espacio disponible.
 * Se adapta al ancho del contenedor y, en pantallas grandes, también a la altura de la ventana.
 */
export default function ScaledPage({ children, heightOffset = 150 }: ScaledPageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.5);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const update = () => {
      const byWidth = el.clientWidth / PAGE_WIDTH;
      // En pantallas grandes (vista lado a lado) también limitamos por altura
      const isSideBySide = window.innerWidth >= 1024;
      const byHeight = isSideBySide
        ? (window.innerHeight - heightOffset) / PAGE_HEIGHT
        : Infinity;
      setScale(Math.max(0.2, Math.min(1, byWidth, byHeight)));
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    window.addEventListener("resize", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", update);
    };
  }, [heightOffset]);

  return (
    <div ref={ref} className="w-full">
      <div
        className="mx-auto overflow-hidden rounded-lg border border-line shadow-sm"
        style={{ width: PAGE_WIDTH * scale, height: PAGE_HEIGHT * scale }}
      >
        <div
          style={{
            width: PAGE_WIDTH,
            height: PAGE_HEIGHT,
            transform: `scale(${scale})`,
            transformOrigin: "top left",
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}