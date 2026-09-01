import { KeyboardEvent, useState } from "react";
import { useCVStore, uid } from "../../store/useCVStore";
import Button from "../ui/Button";

export default function Step4Skills() {
  const { data, addSkill, removeSkill, setStep } = useCVStore();
  const [value, setValue] = useState("");

  const commit = () => {
    const name = value.trim();
    if (!name) return;
    addSkill({ id: uid(), name });
    setValue("");
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      commit();
    }
  };

  return (
    <div className="max-w-xl">
      <h1 className="font-display text-3xl">
        Tus <span className="italic">skills</span>
      </h1>
      <p className="mt-2 text-sm text-ink/60">Escribe una skill y presiona Enter para agregarla.</p>

      <div className="mt-6 flex gap-2">
        <input
          className="field-input"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={onKeyDown}
          placeholder="ej. React, SQL, Agile..."
        />
        <Button variant="solid" onClick={commit}>
          Agregar
        </Button>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {data.skills.map((s) => (
          <span
            key={s.id}
            className="flex items-center gap-2 rounded-full bg-mist px-3 py-1.5 text-sm"
          >
            {s.name}
            <button onClick={() => removeSkill(s.id)} className="text-ink/40 hover:text-red-600">
              ✕
            </button>
          </span>
        ))}
        {data.skills.length === 0 && <p className="text-sm text-ink/40">Aún no agregas skills.</p>}
      </div>

      <div className="mt-10 flex justify-between">
        <Button onClick={() => setStep(2)}>← Atrás</Button>
        <Button variant="solid" onClick={() => setStep(4)}>
          Siguiente →
        </Button>
      </div>
    </div>
  );
}
