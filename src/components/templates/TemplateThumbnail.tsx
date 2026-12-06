import { ComponentType } from "react";
import { CVData } from "../../types/cv";
import { PAGE_WIDTH, PAGE_HEIGHT } from "./CVPage";

interface TemplateThumbnailProps {
  data: CVData;
  component: ComponentType<{ data: CVData }>;
  /** Ancho final de la miniatura en px. La altura se calcula sola (proporción carta real). */
  width?: number;
  className?: string;
}

export default function TemplateThumbnail({
  data,
  component: Component,
  width = 130,
  className = "",
}: TemplateThumbnailProps) {
  const zoom = width / PAGE_WIDTH;
  const height = width * (PAGE_HEIGHT / PAGE_WIDTH);

  return (
    <div
      className={`overflow-hidden rounded-md border border-line bg-white ${className}`}
      style={{ width, height }}
    >
      {/* text-left: las miniaturas viven dentro de un <button>, que centra el texto por defecto */}
      <div className="text-left" style={{ zoom, width: PAGE_WIDTH }}>
        <Component data={data} />
      </div>
    </div>
  );
}