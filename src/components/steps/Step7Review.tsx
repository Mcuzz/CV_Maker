import { useRef, useState } from "react";
import { useCVStore } from "../../store/useCVStore";
import { getTemplate, templateRegistry } from "../templates/templateRegistry";
import TemplateThumbnail from "../templates/TemplateThumbnail";
import Button from "../ui/Button";
import Modal from "../ui/Modal";
import { exportAsJPG, exportAsPDF, exportAsPNG, shareByEmail } from "../../utils/export";
import { launchConfetti } from "../../utils/confetti";
import { STEP_LABELS } from "../../types/cv";
import { PAGE_WIDTH } from "../templates/CVPage";



export default function Step7Review() {
  const { data, setTemplate, setLanguage, setStep } = useCVStore();
  const previewRef = useRef<HTMLDivElement>(null);
  const [fullscreen, setFullscreen] = useState(false);
  const [saved, setSaved] = useState(false);
  const Template = getTemplate(data.templateId).component;

  const handleSave = () => {
    launchConfetti();
    setSaved(true);
  };

  const summaryRows: { label: string; step: number; filled: boolean }[] = [
    { label: STEP_LABELS[0], step: 0, filled: !!(data.contact.firstName && data.contact.email) },
    { label: STEP_LABELS[1], step: 1, filled: data.experience.length > 0 },
    { label: STEP_LABELS[2], step: 2, filled: data.education.length > 0 },
    { label: STEP_LABELS[3], step: 3, filled: data.skills.length > 0 },
    { label: STEP_LABELS[4], step: 4, filled: data.summary.trim().length > 0 },
    { label: STEP_LABELS[5], step: 5, filled: data.customSections.length > 0 },
  ];

  return (
    <div className="max-w-4xl">
      <h1 className="font-display text-3xl">
        Finaliza tu <span className="italic">CV</span>
      </h1>
      <p className="mt-2 text-sm text-ink/60">
        Revisa, elige idioma y plantilla, y descárgalo cuando esté listo.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_260px]">
        {/* Vista previa grande */}
        <div>
          <div className="mb-3 flex items-center justify-between">
            <div className="flex gap-1 rounded-full bg-mist p-1 text-xs">
              {(["es", "en"] as const).map((lang) => (
                <button
                  key={lang}
                  onClick={() => setLanguage(lang)}
                  className={`rounded-full px-3 py-1 font-medium ${
                    data.language === lang ? "bg-ink text-paper" : "text-ink/50"
                  }`}
                >
                  {lang.toUpperCase()}
                </button>
              ))}
            </div>
            <button onClick={() => setFullscreen(true)} className="label-tag hover:text-ink">
              ⤢ Pantalla completa
            </button>
          </div>

          {/* Vista previa VISIBLE — solo para mirar, escala libremente con el contenedor */}
          <div className="mx-auto max-w-sm">
            <Template data={data} />
          </div>

          {/*
            Nodo de EXPORTACIÓN — oculto fuera de la pantalla, renderizado a tamaño real
            (EXPORT_WIDTH, sin zoom ni contenedores que lo recorten). Es el único nodo que
            usan las funciones de exportar/imprimir, así el PDF/PNG/JPG siempre sale
            completo y a tamaño de documento real, sin importar cómo se vea la vista previa.
          */}
          <div
            ref={previewRef}
            id="cv-print-area"
            aria-hidden="true"
            className="pointer-events-none fixed left-[-10000px] top-0"
            style={{ width: PAGE_WIDTH }}
          >
            <Template data={data} />
          </div>

          <div className="mt-4 flex flex-wrap gap-3">
            <Button onClick={exportAsPDF}>🖶 Imprimir / PDF</Button>
            <Button onClick={() => shareByEmail(`CV de ${data.contact.firstName} ${data.contact.lastName}`)}>
              ✉ Email
            </Button>
            <Button onClick={() => previewRef.current && exportAsPNG(previewRef.current, "cv")}>
              ⬇ PNG
            </Button>
            <Button onClick={() => previewRef.current && exportAsJPG(previewRef.current, "cv")}>
              ⬇ JPG
            </Button>
          </div>
        </div>

        {/* Panel lateral: plantillas + resumen */}
        <div>
          <h2 className="label-tag mb-2">Plantillas</h2>
          <div className="grid grid-cols-2 gap-3">
            {templateRegistry.map((t) => (
              <button
                key={t.id}
                onClick={() => setTemplate(t.id)}
                className={`flex flex-col items-center gap-1.5 rounded-lg p-1.5 transition-colors ${
                  data.templateId === t.id ? "bg-accent-soft" : "hover:bg-mist"
                }`}
              >
                <TemplateThumbnail
                  data={data}
                  component={t.component}
                  width={104}
                  className={data.templateId === t.id ? "border-accent border-2" : ""}
                />
                <span className="text-xs font-medium">{t.name}</span>
              </button>
            ))}
          </div>

          <h2 className="label-tag mb-2 mt-6">Secciones del CV</h2>
          <div className="space-y-1.5">
            {summaryRows.map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between rounded-lg border border-line px-3 py-2 text-sm"
              >
                <span className="flex items-center gap-2">
                  <span className={row.filled ? "text-accent" : "text-ink/20"}>●</span>
                  {row.label}
                </span>
                <button onClick={() => setStep(row.step)} className="text-xs text-ink/50 hover:text-ink">
                  Editar
                </button>
              </div>
            ))}
          </div>

          <Button variant="solid" className="mt-6 w-full" onClick={handleSave}>
            Guardar proyecto
          </Button>
        </div>
      </div>

      <div className="mt-10">
        <Button onClick={() => setStep(5)}>← Atrás</Button>
      </div>

      <Modal open={fullscreen} onClose={() => setFullscreen(false)} title="Vista previa">
        <Template data={data} />
      </Modal>

      <Modal open={saved} onClose={() => setSaved(false)} title="">
        <div className="py-6 text-center">
          <p className="font-display text-2xl">¡Suerte!</p>
          <p className="mt-2 text-sm text-ink/60">y gracias por hacerme útil :&gt;</p>
          <Button variant="solid" className="mt-6" onClick={() => setSaved(false)}>
            Listo
          </Button>
        </div>
      </Modal>
    </div>
  );
}
