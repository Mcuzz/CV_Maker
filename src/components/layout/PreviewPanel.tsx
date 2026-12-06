import { useState } from "react";
import { useCVStore } from "../../store/useCVStore";
import { getTemplate, templateRegistry } from "../templates/templateRegistry";
import TemplateThumbnail from "../templates/TemplateThumbnail";
import ScaledPage from "../templates/ScaledPage";
import Modal from "../ui/Modal";

export default function PreviewPanel() {
  const { data, setTemplate } = useCVStore();
  const [pickingTemplate, setPickingTemplate] = useState(false);
  const Template = getTemplate(data.templateId).component;

  return (
    <div className="w-full">
      <div className="sticky top-8">
        <ScaledPage>
          <Template data={data} />
        </ScaledPage>

        <button
          onClick={() => setPickingTemplate(true)}
          className="btn-pill mx-auto mt-3 flex text-xs"
        >
          ⇄ Cambiar plantilla
        </button>
      </div>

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