import { useCVStore } from "../../store/useCVStore";
import Button from "../ui/Button";
import { TextArea } from "../ui/Input";

export default function Step5Summary() {
  const { data, setSummary, setStep } = useCVStore();

  return (
    <div className="max-w-xl">
      <h1 className="font-display text-3xl">
        Cuéntanos <span className="italic">sobre ti</span>
      </h1>
      <p className="mt-2 text-sm text-ink/60">
        Este texto aparece justo debajo de tu título en el CV. 2-3 frases son suficientes.
      </p>

      <div className="mt-6">
        <TextArea
          label="Descripción / resumen profesional"
          value={data.summary}
          onChange={(e) => setSummary(e.target.value)}
          placeholder="Desarrolladora full stack junior con base sólida en diseño de sistemas..."
        />
        <p className="mt-1 text-right text-xs text-ink/40">{data.summary.length} caracteres</p>
      </div>

      <div className="mt-10 flex justify-between">
        <Button onClick={() => setStep(3)}>← Atrás</Button>
        <Button variant="solid" onClick={() => setStep(5)}>
          Siguiente →
        </Button>
      </div>
    </div>
  );
}
