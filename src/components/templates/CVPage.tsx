import { ReactNode } from "react";

/**
 * Tamaño real de una hoja carta (US Letter, 8.5in x 11in) representado en
 * píxeles CSS a 96dpi — el estándar que usan navegadores e impresoras.
 *
 * ESTA ES LA FUENTE ÚNICA DE VERDAD DEL TAMAÑO DE PÁGINA.
 * Ninguna plantilla debe definir su propio ancho/alto — todas envuelven
 * su contenido en <CVPage> para heredar exactamente estas medidas.
 * Así, si algún día cambias el tamaño de papel (por ejemplo a A4),
 * lo cambias aquí una sola vez y se propaga a: vista previa, miniaturas,
 * exportación PNG/JPG y la hoja impresa/PDF (ver @page en index.css).
 */
export const PAGE_WIDTH = 816; // 8.5in * 96dpi
export const PAGE_HEIGHT = 1056; // 11in * 96dpi

interface CVPageProps {
  children: ReactNode;
  className?: string;
}

export default function CVPage({ children, className = "" }: CVPageProps) {
  return (
    <div
      className={`bg-white text-ink shadow-sm print:shadow-none ${className}`}
      style={{
        width: PAGE_WIDTH,
        height: PAGE_HEIGHT,
        boxSizing: "border-box",
      }}
    >
      {children}
    </div>
  );
}
