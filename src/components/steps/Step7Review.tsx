import { useRef, useState } from "react";
import { useCVStore } from "../../store/useCVStore";
import { getTemplate, templateRegistry } from "../templates/templateRegistry";
import TemplateThumbnail from "../templates/TemplateThumbnail";
import Button from "../ui/Button";
import Modal from "../ui/Modal";
import {
  exportAsJPG,
  exportAsPNG,
  shareByEmail,
} from "../../utils/export";
import { launchConfetti } from "../../utils/confetti";
import { STEP_LABELS } from "../../types/cv";
import { PAGE_WIDTH, PAGE_HEIGHT } from "../templates/CVPage";

const PREVIEW_WIDTH = 520;
const PREVIEW_SCALE = PREVIEW_WIDTH / PAGE_WIDTH;
const PREVIEW_HEIGHT = PAGE_HEIGHT * PREVIEW_SCALE;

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

  const handlePNG = async () => {
    if (!previewRef.current) return;

    await exportAsPNG(previewRef.current, "cv");
  };

  const handleJPG = async () => {
    if (!previewRef.current) return;

    await exportAsJPG(previewRef.current, "cv");
  };

  const handlePDF = () => {
    window.print();
  };

  const summaryRows: {
    label: string;
    step: number;
    filled: boolean;
  }[] = [
    {
      label: STEP_LABELS[0],
      step: 0,
      filled: !!(data.contact.firstName && data.contact.email),
    },
    {
      label: STEP_LABELS[1],
      step: 1,
      filled: data.experience.length > 0,
    },
    {
      label: STEP_LABELS[2],
      step: 2,
      filled: data.education.length > 0,
    },
    {
      label: STEP_LABELS[3],
      step: 3,
      filled: data.skills.length > 0,
    },
    {
      label: STEP_LABELS[4],
      step: 4,
      filled: data.summary.trim().length > 0,
    },
    {
      label: STEP_LABELS[5],
      step: 5,
      filled: data.customSections.length > 0,
    },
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
        {/* ============================================================
            VISTA PREVIA
        ============================================================ */}
        <div>
          <div className="mb-3 flex items-center justify-between">
            <div className="flex gap-1 rounded-full bg-mist p-1 text-xs">
              {(["es", "en"] as const).map((lang) => (
                <button
                  key={lang}
                  onClick={() => setLanguage(lang)}
                  className={`rounded-full px-3 py-1 font-medium ${
                    data.language === lang
                      ? "bg-ink text-paper"
                      : "text-ink/50"
                  }`}
                >
                  {lang.toUpperCase()}
                </button>
              ))}
            </div>

            <button
              onClick={() => setFullscreen(true)}
              className="label-tag hover:text-ink"
            >
              ⤢ Pantalla completa
            </button>
          </div>

          {/* ============================================================
              PREVIEW VISIBLE
          ============================================================ */}
          <div
            id="cv-preview"
            className="mx-auto overflow-hidden rounded-xl border border-line bg-mist shadow-sm"
            style={{
              width: "100%",
              maxWidth: PREVIEW_WIDTH,
              height: PREVIEW_HEIGHT,
            }}
          >
            <div
              style={{
                width: PAGE_WIDTH,
                height: PAGE_HEIGHT,
                transform: `scale(${PREVIEW_SCALE})`,
                transformOrigin: "top left",
              }}
            >
              <Template data={data} />
            </div>
          </div>

          {/* ============================================================
              NODO REAL PARA PNG / JPG

              Este nodo NO se usa para la impresión.
              Se mantiene separado porque html-to-image necesita
              un elemento renderizado a tamaño real.
          ============================================================ */}
          <div
            aria-hidden="true"
            style={{
              position: "fixed",
              left: 0,
              bottom: 0,
              width: PAGE_WIDTH,
              height: PAGE_HEIGHT,
              transform: "translateX(-100%)",
              pointerEvents: "none",
              zIndex: -1,
            }}
          >
            <div
              ref={previewRef}
              id="cv-print-area"
              style={{
                width: PAGE_WIDTH,
                height: PAGE_HEIGHT,
                background: "white",
              }}
            >
              <Template data={data} />
            </div>
          </div>

          {/* ============================================================
              ACCIONES
          ============================================================ */}
          <div className="mt-4 flex flex-wrap gap-3">
            <Button onClick={handlePDF}>
              🖶 Imprimir / PDF
            </Button>

            <Button
              onClick={() =>
                shareByEmail(
                  `CV de ${data.contact.firstName} ${data.contact.lastName}`,
                )
              }
            >
              ✉ Email
            </Button>

            <Button onClick={handlePNG}>
              ⬇ PNG
            </Button>

            <Button onClick={handleJPG}>
              ⬇ JPG
            </Button>
          </div>
        </div>

        {/* ============================================================
            PANEL LATERAL
        ============================================================ */}
        <div>
          <h2 className="label-tag mb-2">Plantillas</h2>

          <div className="grid grid-cols-2 gap-3">
            {templateRegistry.map((t) => (
              <button
                key={t.id}
                onClick={() => setTemplate(t.id)}
                className={`flex flex-col items-center gap-1.5 rounded-lg p-1.5 transition-colors ${
                  data.templateId === t.id
                    ? "bg-accent-soft"
                    : "hover:bg-mist"
                }`}
              >
                <TemplateThumbnail
                  data={data}
                  component={t.component}
                  width={104}
                  className={
                    data.templateId === t.id
                      ? "border-accent border-2"
                      : ""
                  }
                />

                <span className="text-xs font-medium">
                  {t.name}
                </span>
              </button>
            ))}
          </div>

          <h2 className="label-tag mb-2 mt-6">
            Secciones del CV
          </h2>

          <div className="space-y-1.5">
            {summaryRows.map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between rounded-lg border border-line px-3 py-2 text-sm"
              >
                <span className="flex items-center gap-2">
                  <span
                    className={
                      row.filled
                        ? "text-accent"
                        : "text-ink/20"
                    }
                  >
                    ●
                  </span>

                  {row.label}
                </span>

                <button
                  onClick={() => setStep(row.step)}
                  className="text-xs text-ink/50 hover:text-ink"
                >
                  Editar
                </button>
              </div>
            ))}
          </div>

          <Button
            variant="solid"
            className="mt-6 w-full"
            onClick={handleSave}
          >
            Guardar proyecto
          </Button>
        </div>
      </div>

      <div className="mt-10">
        <Button onClick={() => setStep(5)}>
          ← Atrás
        </Button>
      </div>

      {/* ============================================================
          MODAL DE PANTALLA COMPLETA
      ============================================================ */}
      <Modal
        open={fullscreen}
        onClose={() => setFullscreen(false)}
        title="Vista previa"
      >
        <Template data={data} />
      </Modal>

      {/* ============================================================
          MODAL DE GUARDADO
      ============================================================ */}
      <Modal open={saved} onClose={() => setSaved(false)} title="">
  <div className="py-6 text-center">
    <p className="font-display text-2xl">¡Suerte!</p>
    <p className="mt-2 text-sm text-ink/60">y gracias por hacerme útil :&gt;</p>

    <a
      href="https://buymeacoffee.com/Mcorde"
      target="_blank"
      rel="noopener noreferrer"
      className="mt-6 inline-flex items-center gap-2 rounded-full border border-ink bg-[#FFDD00] px-5 py-2.5 text-sm font-medium text-ink transition-transform hover:-translate-y-0.5"
    >
      ☕ Invítame un café
    </a>

    <div className="mt-3">
      <Button variant="ghost" onClick={() => setSaved(false)}>
        Listo
      </Button>
    </div>
  </div>
</Modal>
    </div>
  );
}

