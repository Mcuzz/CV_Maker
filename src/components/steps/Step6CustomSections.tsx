import { useState } from "react";
import { useCVStore, uid } from "../../store/useCVStore";
import { CustomSection } from "../../types/cv";
import Button from "../ui/Button";
import { Input } from "../ui/Input";

export default function Step6CustomSections() {
  const { data, addCustomSection, updateCustomSection, removeCustomSection, setStep } = useCVStore();
  const [newTitle, setNewTitle] = useState("");

  const createSection = () => {
    const title = newTitle.trim();
    if (!title) return;
    const section: CustomSection = { id: uid(), title, items: [] };
    addCustomSection(section);
    setNewTitle("");
  };

  const addItem = (section: CustomSection, text: string) => {
    if (!text.trim()) return;
    updateCustomSection(section.id, {
      items: [...section.items, { id: uid(), text: text.trim() }],
    });
  };

  const removeItem = (section: CustomSection, itemId: string) => {
    updateCustomSection(section.id, { items: section.items.filter((i) => i.id !== itemId) });
  };

  return (
    <div className="max-w-xl">
      <h1 className="font-display text-3xl">
        Secciones <span className="italic">a tu medida</span>
      </h1>
      <p className="mt-2 text-sm text-ink/60">
        Agrega certificaciones con link, intereses, idiomas, o cualquier sección extra que quieras mostrar.
      </p>

      <div className="mt-6 flex gap-2">
        <input
          className="field-input"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder="ej. Idiomas, Certificaciones, Intereses..."
        />
        <Button variant="solid" onClick={createSection}>
          + Sección
        </Button>
      </div>

      <div className="mt-6 space-y-5">
        {data.customSections.map((section) => (
          <SectionEditor
            key={section.id}
            section={section}
            onAddItem={(text) => addItem(section, text)}
            onRemoveItem={(id) => removeItem(section, id)}
            onRemoveSection={() => removeCustomSection(section.id)}
          />
        ))}
      </div>

      <div className="mt-10 flex justify-between">
        <Button onClick={() => setStep(4)}>← Atrás</Button>
        <Button variant="solid" onClick={() => setStep(6)}>
          Siguiente →
        </Button>
      </div>
    </div>
  );
}

function SectionEditor({
  section,
  onAddItem,
  onRemoveItem,
  onRemoveSection,
}: {
  section: CustomSection;
  onAddItem: (text: string) => void;
  onRemoveItem: (id: string) => void;
  onRemoveSection: () => void;
}) {
  const [text, setText] = useState("");

  return (
    <div className="rounded-lg border border-line p-4">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="font-medium">{section.title}</h3>
        <button onClick={onRemoveSection} className="text-xs text-ink/40 hover:text-red-600">
          Eliminar sección
        </button>
      </div>

      <div className="mb-3 flex flex-wrap gap-2">
        {section.items.map((it) => (
          <span key={it.id} className="flex items-center gap-1.5 rounded-full bg-mist px-3 py-1 text-xs">
            {it.text}
            <button onClick={() => onRemoveItem(it.id)} className="text-ink/40 hover:text-red-600">
              ✕
            </button>
          </span>
        ))}
      </div>

      <div className="flex gap-2">
        <Input
          label=""
          className="!mb-0"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              onAddItem(text);
              setText("");
            }
          }}
          placeholder="Escribe y presiona Enter"
        />
      </div>
    </div>
  );
}
