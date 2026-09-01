import { useState } from "react";
import { useCVStore } from "../../store/useCVStore";
import { getTemplate, templateRegistry } from "../templates/templateRegistry";
import TemplateThumbnail from "../templates/TemplateThumbnail";
import Modal from "../ui/Modal";

export default function PreviewPanel() {
  const { data, setTemplate } = useCVStore();
  const [expanded, setExpanded] = useState(false);
  const [pickingTemplate, setPickingTemplate] = useState(false);
  const Template = getTemplate(data.templateId).component;

  return (
    <div className="w-full lg:w-[340px] lg:shrink-0">
      <div className="sticky top-8">
        <button
          onClick={() => setExpanded(true)}
          id="cv-print-area"
          className="block w-full overflow-hidden rounded-lg border border-line transition-shadow hover:shadow-md"
          title="Click para ver en grande"
        >
          <Template data={data} />
        </button>

        <button
          onClick={() => setPickingTemplate(true)}
          className="btn-pill mt-3 w-full text-xs"
        >
          ⇄ Cambiar plantilla
        </button>
      </div>

      {/* Vista ampliada */}
      <Modal open={expanded} onClose={() => setExpanded(false)} title="Vista previa">
        <div className="mx-auto max-w-md">
          <Template data={data} />
        </div>
      </Modal>

      {/* Selector de plantillas */}
      <Modal open={pickingTemplate} onClose={() => setPickingTemplate(false)} title="Elige una plantilla">
        <div className="grid grid-cols-2 gap-4">
          {templateRegistry.map((t) => (
            <button
              key={t.id}
              onClick={() => {
                setTemplate(t.id);
                setPickingTemplate(false);
              }}
              className={`flex flex-col items-center gap-2 rounded-lg p-2 transition-colors ${
                data.templateId === t.id ? "bg-accent-soft" : "hover:bg-mist"
              }`}
            >
              <TemplateThumbnail
                data={data}
                component={t.component}
                width={160}
                className={data.templateId === t.id ? "border-accent border-2" : ""}
              />
              <p className="text-xs font-medium">{t.name}</p>
            </button>
          ))}
        </div>
      </Modal>
    </div>
  );
}