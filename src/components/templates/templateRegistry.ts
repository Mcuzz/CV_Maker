import { ComponentType } from "react";
import { CVData, TemplateId } from "../../types/cv";
import TemplateMinimal from "./TemplateMinimal";
import TemplateSidebarColor from "./TemplateSidebarColor";
import TemplateTimeline from "./TemplateTimeline";
import TemplateEditorialBold from "./TemplateEditorialBold";

export interface TemplateDef {
  id: TemplateId;
  name: string;
  component: ComponentType<{ data: CVData }>;
}

// Para agregar una plantilla nueva: crea el componente en este folder
// (envuelve su contenido en <CVPage> para heredar el tamaño de hoja carta)
// y regístrala aquí.
export const templateRegistry: TemplateDef[] = [
  { id: "minimal", name: "Minimal", component: TemplateMinimal },
  { id: "sidebar-color", name: "Sidebar oscuro", component: TemplateSidebarColor },
  { id: "timeline", name: "Timeline", component: TemplateTimeline },
  { id: "editorial-bold", name: "Editorial", component: TemplateEditorialBold },
];

export function getTemplate(id: TemplateId): TemplateDef {
  return templateRegistry.find((t) => t.id === id) ?? templateRegistry[0];
}