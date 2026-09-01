import { useState } from "react";
import { useCVStore, uid } from "../../store/useCVStore";
import { ExperienceItem } from "../../types/cv";
import Button from "../ui/Button";
import { Input, TextArea } from "../ui/Input";
import Modal from "../ui/Modal";

const emptyDraft = (): ExperienceItem => ({
  id: uid(),
  role: "",
  company: "",
  startDate: "",
  endDate: "",
  location: "",
  bullets: [],
});

export default function Step2Experience() {
  const { data, addExperience, updateExperience, removeExperience, setStep } = useCVStore();
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<ExperienceItem>(emptyDraft());
  const [bulletsText, setBulletsText] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);

  const openNew = () => {
    setDraft(emptyDraft());
    setBulletsText("");
    setEditingId(null);
    setOpen(true);
  };

  const openEdit = (item: ExperienceItem) => {
    setDraft(item);
    setBulletsText(item.bullets.join("\n"));
    setEditingId(item.id);
    setOpen(true);
  };

  const save = () => {
    const bullets = bulletsText.split("\n").map((b) => b.trim()).filter(Boolean);
    const item = { ...draft, bullets };
    if (editingId) {
      updateExperience(editingId, item);
    } else {
      addExperience(item);
    }
    setOpen(false);
  };

  return (
    <div className="max-w-xl">
      <h1 className="font-display text-3xl">
        Tu <span className="italic">experiencia laboral</span>
      </h1>
      <p className="mt-2 text-sm text-ink/60">
        Recomendamos detallar tus últimas 2-3 experiencias y ser breve con las más antiguas.
      </p>

      <div className="mt-6 space-y-3">
        {data.experience.map((e) => (
          <div key={e.id} className="rounded-lg border border-line p-4">
            <div className="flex items-start justify-between">
              <div>
                <p className="font-medium">
                  {e.role} <span className="text-ink/50">— {e.company}</span>
                </p>
                <p className="text-xs text-ink/50">
                  {e.startDate} – {e.endDate || "Presente"}
                  {e.location ? `, ${e.location}` : ""}
                </p>
              </div>
              <div className="flex gap-2 text-xs">
                <button onClick={() => openEdit(e)} className="text-ink/50 hover:text-ink">
                  ✎
                </button>
                <button onClick={() => removeExperience(e.id)} className="text-ink/50 hover:text-red-600">
                  🗑
                </button>
              </div>
            </div>
            {e.bullets.length > 0 && (
              <ul className="mt-2 ml-4 list-disc text-sm text-ink/70">
                {e.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            )}
          </div>
        ))}

        <button
          onClick={openNew}
          className="w-full rounded-lg border border-dashed border-ink/30 py-3 text-sm text-ink/60 hover:border-accent hover:text-accent"
        >
          + Agregar experiencia
        </button>
      </div>

      <div className="mt-10 flex justify-between">
        <Button onClick={() => setStep(0)}>← Atrás</Button>
        <Button variant="solid" onClick={() => setStep(2)}>
          Siguiente →
        </Button>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title={editingId ? "Editar experiencia" : "Agregar experiencia"}>
        <div className="space-y-4">
          <Input
            label="Puesto"
            value={draft.role}
            onChange={(e) => setDraft({ ...draft, role: e.target.value })}
            placeholder="ej. Barista"
          />
          <Input
            label="Empresa"
            value={draft.company}
            onChange={(e) => setDraft({ ...draft, company: e.target.value })}
          />
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Inicio"
              value={draft.startDate}
              onChange={(e) => setDraft({ ...draft, startDate: e.target.value })}
              placeholder="ene 2026"
            />
            <Input
              label="Fin"
              value={draft.endDate}
              onChange={(e) => setDraft({ ...draft, endDate: e.target.value })}
              placeholder="Presente"
            />
          </div>
          <Input
            label="Ubicación"
            value={draft.location}
            onChange={(e) => setDraft({ ...draft, location: e.target.value })}
          />
          <TextArea
            label="Logros / responsabilidades (una por línea)"
            value={bulletsText}
            onChange={(e) => setBulletsText(e.target.value)}
            placeholder={"Preparé cafés artesanales...\nManejé cierre de caja diario..."}
          />
          <div className="flex justify-end gap-2">
            <Button onClick={() => setOpen(false)}>Cancelar</Button>
            <Button variant="solid" onClick={save}>
              Guardar
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
