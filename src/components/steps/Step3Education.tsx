import { useState } from "react";
import { useCVStore, uid } from "../../store/useCVStore";
import { EducationItem } from "../../types/cv";
import Button from "../ui/Button";
import { Input, TextArea } from "../ui/Input";
import Modal from "../ui/Modal";

const emptyDraft = (): EducationItem => ({
  id: uid(),
  title: "",
  institution: "",
  startDate: "",
  endDate: "",
  description: "",
});

export default function Step3Education() {
  const { data, addEducation, updateEducation, removeEducation, setStep } = useCVStore();
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<EducationItem>(emptyDraft());
  const [editingId, setEditingId] = useState<string | null>(null);

  const openNew = () => {
    setDraft(emptyDraft());
    setEditingId(null);
    setOpen(true);
  };
  const openEdit = (item: EducationItem) => {
    setDraft(item);
    setEditingId(item.id);
    setOpen(true);
  };
  const save = () => {
    if (editingId) updateEducation(editingId, draft);
    else addEducation(draft);
    setOpen(false);
  };

  return (
    <div className="max-w-xl">
      <h1 className="font-display text-3xl">
        Tu <span className="italic">educación</span>
      </h1>
      <p className="mt-2 text-sm text-ink/60">Agrega tantos títulos o certificados como tengas.</p>

      <div className="mt-6 space-y-3">
        {data.education.map((ed) => (
          <div key={ed.id} className="rounded-lg border border-line p-4">
            <div className="flex items-start justify-between">
              <div>
                <p className="font-medium">
                  {ed.title} <span className="text-ink/50">— {ed.institution}</span>
                </p>
                <p className="text-xs text-ink/50">
                  {ed.startDate} – {ed.endDate}
                </p>
                {ed.description && <p className="mt-1 text-sm text-ink/70">{ed.description}</p>}
              </div>
              <div className="flex gap-2 text-xs">
                <button onClick={() => openEdit(ed)} className="text-ink/50 hover:text-ink">
                  ✎
                </button>
                <button onClick={() => removeEducation(ed.id)} className="text-ink/50 hover:text-red-600">
                  🗑
                </button>
              </div>
            </div>
          </div>
        ))}

        <button
          onClick={openNew}
          className="w-full rounded-lg border border-dashed border-ink/30 py-3 text-sm text-ink/60 hover:border-accent hover:text-accent"
        >
          + Agregar título / certificado
        </button>
      </div>

      <div className="mt-10 flex justify-between">
        <Button onClick={() => setStep(1)}>← Atrás</Button>
        <Button variant="solid" onClick={() => setStep(3)}>
          Siguiente →
        </Button>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title={editingId ? "Editar educación" : "Agregar educación"}>
        <div className="space-y-4">
          <Input
            label="Título / certificado"
            value={draft.title}
            onChange={(e) => setDraft({ ...draft, title: e.target.value })}
            placeholder="ej. Ing. Software"
          />
          <Input
            label="Institución"
            value={draft.institution}
            onChange={(e) => setDraft({ ...draft, institution: e.target.value })}
          />
          
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Inicio"
              value={draft.startDate}
              onChange={(e) => setDraft({ ...draft, startDate: e.target.value })}
            />
            <Input
              label="Fin"
              value={draft.endDate}
              onChange={(e) => setDraft({ ...draft, endDate: e.target.value })}
            />
          </div>
          <TextArea
            label="Descripción (opcional)"
            value={draft.description}
            onChange={(e) => setDraft({ ...draft, description: e.target.value })}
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
